package main

import (
	"context"
	"errors"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	"github.com/fssrepository/myscoutee-base/server/go/domain/accounts/api"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	accountservice "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/service"
	contracts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/transport"
	chat "github.com/fssrepository/myscoutee-base/server/go/domain/chat/config"
	devices "github.com/fssrepository/myscoutee-base/server/go/domain/chat/controller"
	chatapi "github.com/fssrepository/myscoutee-base/server/go/domain/chat/transport"
	email "github.com/fssrepository/myscoutee-base/server/go/domain/email/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/controller"
	translations "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	indexes "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/config"
	notifications "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/controller"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	notificationapi "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/transport"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	projections "github.com/fssrepository/myscoutee-backend/go/common/config/mongo"
	profile "github.com/fssrepository/myscoutee-backend/go/domain/accounts/service"
	affinity "github.com/fssrepository/myscoutee-backend/go/domain/affinity/service"
	chatconfig "github.com/fssrepository/myscoutee-backend/go/domain/chat/config"
	chatcontroller "github.com/fssrepository/myscoutee-backend/go/domain/chat/controller"
	chataccess "github.com/fssrepository/myscoutee-backend/go/domain/chat/service"
	scheduled "github.com/fssrepository/myscoutee-backend/go/domain/email/service"
	emailprivacy "github.com/fssrepository/myscoutee-backend/go/domain/email/transport"
	events "github.com/fssrepository/myscoutee-backend/go/domain/events/service"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	adminsocket "github.com/fssrepository/myscoutee-backend/go/domain/notifications/websocket"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := emailprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := indexes.EnsureGrouped(ctx, database, "notificationTemplates", "templateKey", "notification_template_key_group", "notification_template_key"); err != nil {
			return err
		}
		if err := indexes.EnsureRules(ctx, database); err != nil {
			return err
		}
		if err := scheduled.EnsureMessageIndexes(ctx, database); err != nil {
			return err
		}
		if err := chat.EnsureMediaIndexes(ctx, database); err != nil {
			return err
		}
		return nil
	}); err != nil {
		return err
	}
	labels, err := localization.RegisterWithCaches(ctx, mux, db)
	if err != nil {
		return err
	}
	if err := translations.Register(mux, db, labels); err != nil {
		return err
	}
	auth, err := accounts.NewAuth(ctx, db, labels)
	if err != nil {
		return err
	}
	auth.Notifications = jobs.Routing{Parameters: config.NotificationParameters, Workspaces: community.NotificationWorkspaces}
	email.Register(mux, auth, db, labels)
	if err := chatapi.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := notificationapi.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	deviceClient, err := contracts.AccountDevices.Client()
	if err != nil {
		return err
	}
	devices.RegisterDevicesWithOwner(mux, auth, func(a accountservice.Accounts) api.AccountDevices {
		return contracts.RemoteDevices{Remote: deviceClient.For(a.Demo)}
	})
	client, err := contracts.AccountNotifications.Client()
	if err != nil {
		return err
	}
	auth.Notifications.InboxAccounts = func(demo bool) api.DeliveryAccounts { return contracts.RemoteNotifications{Remote: client.For(demo)} }
	chatState := devices.RegisterChats(ctx, mux, auth, db.Redis, chatconfig.Presentation())
	chatcontroller.RegisterChats(mux, auth, chatState)
	chatcontroller.RegisterResourceConversations(mux, auth, chatState)
	chatcontroller.RegisterSupport(mux, auth, chatState)
	observer := &accountservice.StatusObserver{Changed: affinity.AdminStatusChanged, Support: func(ctx context.Context, store *mongo.Database, demo bool, user, message bson.M) error {
		_, status := chataccess.SendAdminSupportMessage(ctx, chatState.Chats(store, demo, auth.FirebaseEnabled(), user), user, message, "blocked")
		if status != 200 {
			return errors.New("profile support delivery pending")
		}
		return nil
	}}
	registries := jobs.ScheduledJobs(db, true)
	if err := projections.StartProducer(ctx, db, registries, "notifications"); err != nil {
		return err
	}
	for _, registry := range registries {
		outbox := jobs.Outbox{DB: registry.DB, Demo: registry.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
		scheduled.WatchDeliveries(db.Changes[registry.DB], registry, labels[registry.DB])
		messages := scheduled.MessageWorker{Labels: labels[registry.DB], Inactivate: profile.AccountInactivity(observer), Audience: events.NotificationAudience}
		messages.Watch(db.Changes[registry.DB], registry, outbox)
		messages.WatchCampaigns(ctx, db.Changes[registry.DB], registry, outbox)
	}
	adminsocket.Register(ctx, mux, auth, registries)
	notifications.StartDelivery(db, registries, auth, chatState.Connected)
	notifications.RegisterWithAccounts(mux, auth, true, auth.Notifications.InboxAccounts)
	return nil
}
