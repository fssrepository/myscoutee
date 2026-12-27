package main

import (
	"context"
	"github.com/fssrepository/myscoutee-base/server/go/common/bootstrap"
	helptransport "github.com/fssrepository/myscoutee-base/server/go/domain/help/transport"
	helpconfig "github.com/fssrepository/myscoutee-backend/go/domain/help/config"
	"net/http"
)

const defaultAPK = "1"

func (a *assembly) register(ctx context.Context, mux *http.ServeMux, db bootstrap.Databases) error {
	return helptransport.Register(ctx, mux, db, helpconfig.Documents())
}
