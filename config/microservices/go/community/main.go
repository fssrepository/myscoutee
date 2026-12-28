package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	devices "github.com/fssrepository/myscoutee-base/server/go/domain/chat/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	projections "github.com/fssrepository/myscoutee-backend/go/common/config/mongo"
	profile "github.com/fssrepository/myscoutee-backend/go/domain/accounts/service"
	campaignconfig "github.com/fssrepository/myscoutee-backend/go/domain/campaigns/config"
	campaignsapi "github.com/fssrepository/myscoutee-backend/go/domain/campaigns/controller"
	campaigns "github.com/fssrepository/myscoutee-backend/go/domain/campaigns/service"
	chatconfig "github.com/fssrepository/myscoutee-backend/go/domain/chat/config"
	chataccess "github.com/fssrepository/myscoutee-backend/go/domain/chat/service"
	communityconfig "github.com/fssrepository/myscoutee-backend/go/domain/community/config"
	communityapi "github.com/fssrepository/myscoutee-backend/go/domain/community/controller"
	communityCounters "github.com/fssrepository/myscoutee-backend/go/domain/community/service"
	contentconfig "github.com/fssrepository/myscoutee-backend/go/domain/content/config"
	content "github.com/fssrepository/myscoutee-backend/go/domain/content/controller"
	contentprivacy "github.com/fssrepository/myscoutee-backend/go/domain/content/transport"
	eventsapi "github.com/fssrepository/myscoutee-backend/go/domain/events/controller"
	events "github.com/fssrepository/myscoutee-backend/go/domain/events/service"
	eventsprivacy "github.com/fssrepository/myscoutee-backend/go/domain/events/transport"
	feedbackapi "github.com/fssrepository/myscoutee-backend/go/domain/feedback/controller"
	feedback "github.com/fssrepository/myscoutee-backend/go/domain/feedback/service"
	feedbackprivacy "github.com/fssrepository/myscoutee-backend/go/domain/feedback/transport"
	groupapi "github.com/fssrepository/myscoutee-backend/go/domain/groups/controller"
	groupTypes "github.com/fssrepository/myscoutee-backend/go/domain/groups/api"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	helpconfig "github.com/fssrepository/myscoutee-backend/go/domain/help/config"
	payments "github.com/fssrepository/myscoutee-backend/go/domain/payments/service"
	checkout "github.com/fssrepository/myscoutee-backend/go/domain/payments/transport"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := eventsprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := contentprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := eventsprivacy.PurgeFeedback.Register(mux, db, feedback.PurgeFeedback); err != nil {
		return err
	}
	if err := feedbackprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := groupTypes.WatchWorkspaceTypes(ctx, database, db.Changes[database]); err != nil {
			return err
		}
		if err := communityconfig.EnsureIndexes(ctx, database); err != nil {
			return err
		}
		if err := campaignconfig.EnsureIndexes(ctx, database); err != nil {
			return err
		}
		if err := feedback.EnsureFeedbackIndexes(ctx, database); err != nil {
			return err
		}
		if err := events.EnsureMingleIndexes(ctx, database); err != nil {
			return err
		}
		if err := events.EnsureWatchIndexes(ctx, database); err != nil {
			return err
		}
		if err := events.EnsurePlanIndex(ctx, database); err != nil {
			return err
		}
		if err := events.EnsureLifecycleIndex(ctx, database); err != nil {
			return err
		}
		if err := events.EnsureTicketIndexes(ctx, database); err != nil {
			return err
		}
		if err := contentconfig.EnsureIndexes(ctx, database); err != nil {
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
	registries := jobs.ScheduledJobs(db, true)
	if err := projections.StartProducer(ctx, db, registries, "events"); err != nil {
		return err
	}
	client, err := checkout.NewCheckout()
	if err != nil {
		return err
	}
	remove := func(ctx context.Context, box jobs.Outbox, profile bson.M, id, uid string) int {
		_, code := eventsapi.ApplyEventRemoval(ctx, box, db.Redis, chatState, profile, id, uid, client)
		return code
	}
	box := func(r *jobs.NotificationRuleRegistry) jobs.Outbox {
		return jobs.Outbox{DB: r.DB, Demo: r.Demo, Firebase: auth.FirebaseEnabled(), Routing: auth.Notifications}
	}
	if err := eventsprivacy.RegisterMemberships(mux, db, registries, func(ctx context.Context, job jobs.JobRule) error {
		return payments.FinishCancellations(ctx, job, box(job.Registry), db.Real == db.Demo, remove, client)
	}, func(ctx context.Context, job jobs.JobRule, id, uid, now string) error {
		outbox := box(job.Registry)
		if job.Group != nil {
			outbox.Group = *job.Group
		}
		expire := payments.MembershipExpiry(profile.RefreshEventCounters, client.Basket(outbox))
		return expire(ctx, outbox.DB, job.Group, id, uid, now)
	}); err != nil {
		return err
	}
	for _, registry := range registries {
		events.WatchMembershipCounters(db.Changes[registry.DB], registry.DB)
		eventsapi.LifecycleWork().Recovery().Watch(db.Changes[registry.DB], registry.DB)
		communityCounters.WatchCommunityCounters(db.Changes[registry.DB], registry.DB)
		campaigns.WatchCounters(db.Changes[registry.DB], registry.DB)
		feedback.WatchFeedbackCounters(db.Changes[registry.DB], registry.DB)
		feedback.WatchEvaluationCounters(db.Changes[registry.DB], registry.DB)
		outbox := box(registry)
		payments.WatchEventCancellations(db.Changes[registry.DB], registry, outbox, db.Real == db.Demo, remove, client)
		communityCounters.WatchVoting(db.Changes[registry.DB], registry, outbox)
		scheduler := eventsapi.Scheduler()
		scheduler.WatchInvitations(db.Changes[registry.DB], registry, outbox)
		scheduler.WatchMingle(db.Changes[registry.DB], registry, outbox)
		scheduler.WatchGroups(db.Changes[registry.DB], registry, outbox, eventsapi.RoomChat(chatState.Chats(registry.DB, registry.Demo, auth.FirebaseEnabled(), nil)))
		events.WatchAvailability(db.Changes[registry.DB], registry, outbox, profile.RefreshEventCounters)
		content.Review(registry.DB, registry.Demo, auth.FirebaseEnabled(), chatState).Watch(db.Changes[registry.DB], registry)
		communityCounters.WatchScheduledCases(db.Changes[registry.DB], registry, outbox, func(ctx context.Context, item *communityCounters.CaseConversation) error {
			return chataccess.SyncCaseChat(ctx, chatState.Chats(registry.DB, registry.Demo, auth.FirebaseEnabled(), nil), item.ID, item)
		})
	}
	documents := helpconfig.Documents()
	communityapi.Register(mux, auth, chatState)
	campaignsapi.Register(mux, auth)
	feedbackapi.Register(mux, auth, db.Redis)
	groupapi.Register(mux, auth, db.Redis)
	eventsapi.RegisterEvents(mux, auth, db.Redis, chatState, client)
	eventsapi.RegisterMembers(mux, auth, db.Redis, chatState, client)
	content.RegisterShareTokens(mux, auth)
	content.RegisterPhotoFeed(mux, auth)
	content.RegisterContentModeration(mux, auth, chatState)
	return content.Landing{Documents: documents, Labels: labels}.Register(ctx, mux, db)
}
