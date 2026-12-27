package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	devices "github.com/fssrepository/myscoutee-base/server/go/domain/chat/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	chatconfig "github.com/fssrepository/myscoutee-backend/go/domain/chat/config"
	memberships "github.com/fssrepository/myscoutee-backend/go/domain/events/transport"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	paymentconfig "github.com/fssrepository/myscoutee-backend/go/domain/payments/config"
	paymentapi "github.com/fssrepository/myscoutee-backend/go/domain/payments/controller"
	payments "github.com/fssrepository/myscoutee-backend/go/domain/payments/service"
	paymentsprivacy "github.com/fssrepository/myscoutee-backend/go/domain/payments/transport"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := paymentsprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := paymentconfig.EnsureBasketIndexes(ctx, database); err != nil {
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
	chatState := devices.ClientState(auth, db.Redis, chatconfig.Presentation())
	if err := paymentsprivacy.RegisterCheckout(mux, db, auth.Notifications); err != nil {
		return err
	}
	client, err := memberships.CheckoutMemberships.Client()
	if err != nil {
		return err
	}
	registries := jobs.ScheduledJobs(db, true)
	for _, registry := range registries {
		outbox := jobs.Outbox{DB: registry.DB, Demo: registry.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
		remote := client.For(registry.Demo)
		payments.WatchPaymentCancellations(db.Changes[registry.DB], registry, outbox, func(ctx context.Context, job jobs.JobRule) error {
			return memberships.SendMembership(ctx, remote, job.Group, "", "", "")
		})
		payments.WatchExchangeRates(db.Changes[registry.DB], registry, outbox)
		payments.WatchCardExpiry(db.Changes[registry.DB], registry, outbox)
		payments.WatchBasketExpiry(db.Changes[registry.DB], registry, auth.Notifications, func(ctx context.Context, _ *mongo.Database, group *string, id, uid, now string) error {
			return memberships.SendMembership(ctx, remote, group, id, uid, now)
		})
	}
	paymentapi.Register(mux, auth, labels)
	paymentapi.RegisterMethods(mux, auth, db.Demo)
	paymentapi.RegisterEventCheckout(mux, auth, chatState)
	return nil
}
