package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	accounts "github.com/fssrepository/myscoutee-base/server/go/domain/accounts/controller"
	localization "github.com/fssrepository/myscoutee-base/server/go/domain/localization/transport"
	jobs "github.com/fssrepository/myscoutee-base/server/go/domain/notifications/service"
	"github.com/fssrepository/myscoutee-backend/go/common/config"
	community "github.com/fssrepository/myscoutee-backend/go/domain/groups/service"
	operator "github.com/fssrepository/myscoutee-backend/go/domain/operator/controller"
	operatorservice "github.com/fssrepository/myscoutee-backend/go/domain/operator/service"
	operatorprivacy "github.com/fssrepository/myscoutee-backend/go/domain/operator/transport"
	registryconfig "github.com/fssrepository/myscoutee-backend/go/domain/registry/config"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	if err := operatorprivacy.RegisterPrivacy(mux, db); err != nil {
		return err
	}
	if err := db.Across(func(database *mongo.Database) error {
		if err := operatorservice.EnsureRegistryIndexes(ctx, database); err != nil {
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
	operator.RegisterRegistry(mux, auth, labels)
	operatorservice.OperatorRegistry{DB: db.Real, Config: registryconfig.Load(false), Labels: labels[db.Real], Accept: "en"}.StartReports(ctx)
	operatorservice.StartIdentityJobs(ctx, db.Real, db.Demo)
	return nil
}
