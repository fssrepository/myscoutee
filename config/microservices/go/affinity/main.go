package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	projections "github.com/fssrepository/myscoutee-backend/go/common/config/mongo"
	rates "github.com/fssrepository/myscoutee-backend/go/domain/affinity/controller"
	affinity "github.com/fssrepository/myscoutee-backend/go/domain/affinity/service"
	affinityprivacy "github.com/fssrepository/myscoutee-backend/go/domain/affinity/transport"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	platformjobs "github.com/fssrepository/myscoutee-backend/go/domain/platform/service"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := affinityprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := affinity.EnsureGraphIndexes(ctx, database); err != nil {
			return err
		}
		if err := affinity.EnsureRecomputeIndexes(ctx, database); err != nil {
			return err
		}
		return affinity.InitializeRatings(ctx, database)
	}); err != nil {
		return err
	}
	labels, err := localization.Caches(db)
	if err != nil {
		return err
	}
	auth, err := accounts.NewAuth(ctx, db, labels)
	if err != nil {
		return err
	}
	auth.Notifications = jobs.Routing{Parameters: config.NotificationParameters, Workspaces: community.NotificationWorkspaces}
	registries := jobs.ScheduledJobs(db, true)
	if err := projections.StartProducer(ctx, db, registries, "affinity"); err != nil {
		return err
	}
	for _, registry := range registries {
		affinity.StartGraphLayout(ctx, registry, labels[registry.DB])
		outbox := jobs.Outbox{DB: registry.DB, Demo: registry.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
		affinity.RecomputeWorker{ModelStatus: platformjobs.ModelStatus{Outbox: outbox}}.Start(ctx, db.Changes[registry.DB], registry, labels[registry.DB])
	}
	rates.Register(mux, auth, db.Redis)
	return nil
}
