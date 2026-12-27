# Server language gaps

Development uses Go and Angular. Keep this table for reference if we ever
switch to Java or Rust. No ports are planned.

For each new Go behavior, link the test at the relevant release or commit.
Record known differences and leave untested alternatives marked `Unverified`.

| Server behavior | Go test | Java | Rust |
| --- | --- | --- | --- |
| Keep Firebase login available with deployment schema 1.6.1 after migration | [1.6.1](https://github.com/fssrepository/myscoutee-base/blob/v1.6.1/server/go/domain/platform/controller/deployment_test.go) | Accepts 1.6.0 only | Accepts 1.6.0 only |
| Let members read their own saved profile images in the selected workspace | [1.6.1](https://github.com/fssrepository/myscoutee-server/blob/v1.6.1/go/domain/access/security/media_policy_facts_test.go) | Unverified | Unverified |
