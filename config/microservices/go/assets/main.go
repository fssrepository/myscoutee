package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	devices "github.com/fssrepository/myscoutee-base/server/go/domain/chat/controller"
	media "github.com/fssrepository/myscoutee-base/server/go/domain/media/controller"
	storage "github.com/fssrepository/myscoutee-base/server/go/domain/media/service"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	"github.com/fssrepository/myscoutee-backend/go/common/delivery"
	"github.com/fssrepository/myscoutee-backend/go/common/delivery/lifecycle"
	access "github.com/fssrepository/myscoutee-backend/go/domain/access/security"
	assets "github.com/fssrepository/myscoutee-backend/go/domain/assets/controller"
	assetsprivacy "github.com/fssrepository/myscoutee-backend/go/domain/assets/transport"
	chatconfig "github.com/fssrepository/myscoutee-backend/go/domain/chat/config"
	communityCounters "github.com/fssrepository/myscoutee-backend/go/domain/community/service"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	mediadeletion "github.com/fssrepository/myscoutee-backend/go/domain/media/service"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := assetsprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := lifecycle.EnsureIndex(ctx, database.Collection("assets")); err != nil {
			return err
		}
		return nil
	}); err != nil {
		return err
	}
	auth, err := accounts.NewAuth(ctx, db, nil)
	if err != nil {
		return err
	}
	auth.Notifications = jobs.Routing{Parameters: config.NotificationParameters, Workspaces: community.NotificationWorkspaces}
	chatState := devices.ClientState(auth, db.Redis, chatconfig.Presentation())
	store := media.Register(mux, auth, chatState, access.ResourceMedia)
	registries := jobs.ScheduledJobs(db, true)
	for _, registry := range registries {
		outbox := jobs.Outbox{DB: registry.DB, Demo: registry.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
		assets.LifecycleWork(outbox).Recovery().Watch(db.Changes[registry.DB], registry.DB)
	}
	retries, err := delivery.NewWorker(ctx)
	if err != nil {
		return err
	}
	deletions, err := storage.StartDeletionWorkers(ctx, registries, store, true)
	if err != nil {
		return err
	}
	for _, worker := range deletions {
		communityCounters.WatchDocumentDeletion(db.Changes[worker.DB], worker.MediaDeletionProcessor)
		if err := mediadeletion.RegisterRetries(retries, db.Changes[worker.DB], worker); err != nil {
			return err
		}
	}
	assets.Register(mux, auth, db.Redis)
	return nil
}
