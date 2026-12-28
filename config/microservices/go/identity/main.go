package main

import (
	"context"
	"errors"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accountconfig "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/config"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	accountservice "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/service"
	contracts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/transport"
	devices "github.com/fssrepository/myscoutee-base/server/go/domain/chat/controller"
	chats "github.com/fssrepository/myscoutee-base/server/go/domain/chat/service"
	integrations "github.com/fssrepository/myscoutee-base/server/go/domain/integrations/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	storage "github.com/fssrepository/myscoutee-base/server/go/domain/media/service"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	platform "github.com/fssrepository/myscoutee-base/server/go/domain/platform/controller"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	"github.com/fssrepository/myscoutee-backend/go/common/delivery"
	profileapi "github.com/fssrepository/myscoutee-backend/go/domain/accounts/controller"
	contacts "github.com/fssrepository/myscoutee-backend/go/domain/accounts/repository"
	profile "github.com/fssrepository/myscoutee-backend/go/domain/accounts/service"
	adminapi "github.com/fssrepository/myscoutee-backend/go/domain/administration/controller"
	adminservice "github.com/fssrepository/myscoutee-backend/go/domain/administration/service"
	telemetry "github.com/fssrepository/myscoutee-backend/go/domain/administration/transport"
	affinity "github.com/fssrepository/myscoutee-backend/go/domain/affinity/service"
	chatconfig "github.com/fssrepository/myscoutee-backend/go/domain/chat/config"
	chataccess "github.com/fssrepository/myscoutee-backend/go/domain/chat/service"
	groupTypes "github.com/fssrepository/myscoutee-backend/go/domain/groups/api"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	helpconfig "github.com/fssrepository/myscoutee-backend/go/domain/help/config"
	integrationController "github.com/fssrepository/myscoutee-backend/go/domain/integrations/controller"
	integrationService "github.com/fssrepository/myscoutee-backend/go/domain/integrations/service"
	payments "github.com/fssrepository/myscoutee-backend/go/domain/payments/service"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := db.Across(func(database *mongo.Database) error {
		if err := groupTypes.WatchWorkspaceTypes(ctx, database, db.Changes[database]); err != nil {
			return err
		}
		if err := contacts.EnsureContactIndexes(ctx, database); err != nil {
			return err
		}
		if err := adminservice.EnsureTelemetryIndexes(ctx, database); err != nil {
			return err
		}
		if err := integrationService.EnsureInviteIndexes(ctx, database); err != nil {
			return err
		}
		if err := integrationService.EnsureWebhookIndexes(ctx, database); err != nil {
			return err
		}
		return nil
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
	a.identity = auth
	if err := contracts.RegisterDeviceOwner(mux, db); err != nil {
		return err
	}
	if err := contracts.RegisterNotifications(mux, db); err != nil {
		return err
	}
	if err := contracts.RegisterConsents(mux, db); err != nil {
		return err
	}
	platform.RegisterConfiguration(mux, auth, payments.AvailableProviders, payments.ValidExchangeSource)
	platform.RegisterTLS(mux, auth, "/var/lib/myscoutee/tls")
	auth.Workspace = profile.Select
	chatState := devices.ClientState(auth, db.Redis, chatconfig.Presentation())
	var store storage.ObjectStore
	if s := storage.NewObjectStore(); s != nil {
		store = s
	}
	integrationAPI := integrations.Config{Product: func(bind integrations.Bind) {
		integrationController.Register(bind, db.Redis, store)
		integrationController.RegisterDomain(bind, chatState)
	}, Webhook: &integrations.Watch{Configure: integrationService.ConfigureWatch, Send: integrationService.SendWatch}, EventOwnership: integrationService.EventOwnership, Capabilities: integrationService.GroupCapabilities, AdminStatistics: integrationService.AdminStatistics, Summaries: integrationService.AccountSummaries, Workspace: integrationService.MCPWorkspace, DisableWebhooks: integrationService.DisableTokenWebhooks}
	integrationAPI.Register(mux, auth, chatState)
	observer := &accountservice.StatusObserver{Changed: affinity.AdminStatusChanged, Support: func(ctx context.Context, store *mongo.Database, demo bool, user, message bson.M) error {
		_, status := chataccess.SendAdminSupportMessage(ctx, chatState.Chats(store, demo, auth.FirebaseEnabled(), user), user, message, "blocked")
		if status != 200 {
			return errors.New("profile support delivery pending")
		}
		return nil
	}}
	registries := jobs.ScheduledJobs(db, true)
	for _, registry := range registries {
		adminservice.WatchTelemetry(ctx, db.Changes[registry.DB], registry, labels[registry.DB])
		outbox := jobs.Outbox{DB: registry.DB, Demo: registry.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
		integrationService.WatchResourceChanges(ctx, db.Changes[registry.DB], registry.DB)
		integrationService.WatchEncounters(db.Changes[registry.DB], registry, outbox.Routing)
		chats.WatchContactAccess(db.Changes[registry.DB], outbox)
	}
	retries, err := delivery.NewWorker(ctx)
	if err != nil {
		return err
	}
	for _, worker := range integrationAPI.WebhookWorkers(auth, registries) {
		if err := integrationService.RegisterWebhookRetries(retries, db.Changes[worker.Registry.DB], worker); err != nil {
			return err
		}
	}
	if err := telemetry.RegisterSignals(mux, db); err != nil {
		return err
	}

	// Manual runs share the processor, while the assets service owns the timer.
	var deletions []storage.MediaDeletionWorker
	for _, registry := range registries {
		processor := storage.MediaDeletionProcessor{DB: registry.DB, Store: store, SeparateRetryQueue: true}
		deletions = append(deletions, storage.MediaDeletionWorker{MediaDeletionProcessor: processor, Registry: registry})
	}
	adminapi.RegisterNotifications(ctx, mux, auth, registries, deletions, chatState, labels)
	privacy, err := accountconfig.AccountPrivacy()
	if err != nil {
		return err
	}
	product, err := profile.RemoteProductPurge()
	if err != nil {
		return err
	}
	purge := accountservice.DeletedAccountPurge{Store: store, Product: product, Remote: privacy}
	purge.Start(ctx, registries)
	accountservice.DeletedAccountWarning{Purge: purge, Labels: labels}.Start(ctx, registries)
	if err := platform.RegisterUpdates(ctx, mux, auth, "myscoutee"); err != nil {
		return err
	}
	auth.Register(mux, profile.Read)
	auth.RegisterProfileWrites(mux, profile.ProfileWriter{})
	auth.RegisterLifecycle(mux, observer)
	profileapi.Register(mux, auth)
	profileapi.RegisterModeration(mux, auth, db.Redis)
	documents := helpconfig.Documents()
	adminapi.RegisterIdeas(mux, auth, documents, store, db.Redis)
	adminapi.RegisterHelp(mux, auth, documents, db.Redis)
	adminapi.RegisterAffinityGraph(mux, auth)
	adminapi.RegisterStats(mux, auth, labels)
	adminapi.RegisterParams(mux, auth, labels, db.Redis)
	adminapi.RegisterModeration(mux, auth, chatState, observer, db.Redis)
	integrationController.RegisterParticipantInvites(mux, auth, db.Redis)

	if err := (platform.Config{DemoProvider: payments.DemoProvider}).Register(ctx, mux, db); err != nil {
		return err
	}
	return (accounts.Config{Memberships: community.Memberships}).Register(ctx, mux, db)
}
