# Server language gaps

Development uses Go and Angular. Keep this table for reference if we ever
switch to Java or Rust. No ports are planned.

For each new Go behavior, link the test at the relevant release or commit.
Record known differences and leave untested alternatives marked `Unverified`.

| Server behavior | Go test | Java | Rust |
| --- | --- | --- | --- |
| Schedule the next push delivery at the configured local hour across clock changes | [Base notification tests](https://github.com/fssrepository/myscoutee-base/blob/2e524345afe6118c25df6db4d3ca3fda1bd94258/server/go/domain/notifications/service/notification_delivery_test.go) | Adds elapsed hours to local midnight | Adds elapsed hours to local midnight |
| Register cards through the configured live gateway, verify a Stripe SetupIntent and release a disclosed verification hold before saving | [Go registration and checkout tests](https://github.com/fssrepository/myscoutee-backend/blob/4797dfd60435e534fe440642ce15bdb81e7e659d/go/domain/payments/service/live_card_payment_integration_test.go) | Registration uses the simulator only | Registration uses the simulator only |
| Switch the Barion API, checkout and 3D Secure SDK together on an isolated test server with `PAYMENT_BARION_SANDBOX=true` | [Go environment checks](https://github.com/fssrepository/myscoutee-backend/blob/4797dfd60435e534fe440642ce15bdb81e7e659d/go/domain/payments/service/live_card_payment_integration_test.go) | Unverified | Unverified |
| Reuse one-click tokens and complete issuer challenges, including retries after a missing response | [Go provider tests](https://github.com/fssrepository/myscoutee-backend/blob/4797dfd60435e534fe440642ce15bdb81e7e659d/go/domain/payments/service/live_card_payment_test.go) | Barion sends TraceId for a saved card | Barion sends TraceId for a saved card |
| Forward optional simulated hold details to the existing registration popup | [Go response and verification tests](https://github.com/fssrepository/myscoutee-backend/blob/4797dfd60435e534fe440642ce15bdb81e7e659d/go/domain/payments/service/live_card_payment_test.go) | Unverified | Unverified |
| Keep Firebase login available with deployment schema 1.6.1 after migration | [1.6.1](https://github.com/fssrepository/myscoutee-base/blob/v1.6.1/server/go/domain/platform/controller/deployment_test.go) | Accepts 1.6.0 only | Accepts 1.6.0 only |
| Let members read their own saved profile images in the selected workspace | [1.6.1](https://github.com/fssrepository/myscoutee-backend/blob/v1.6.1/go/domain/access/security/media_policy_facts_test.go) | Unverified | Unverified |
