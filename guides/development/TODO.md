# MyScoutee tasks

## MSC-149

### Release checks for a later run

- [ ] **149.01** Run GitHub Actions and GitLab CI on their runners. Verify a
  full DEB for `x.y.0` and a partial update for a patch. Check the DEB and
  checksum on GitHub and test GitLab's manual deployment on VMware.
  Confirm the Android build passes `verify:apk` for the release version
  and embeds the matching web build.

### Next Netcup maintenance window

- [ ] **149.02** When 1.6.2 is available, rehearse the direct **1.6.1 → 1.6.2**
  update on VMware with app 1.6.1 on the 1.5.0 DEB. Skip the
  [archived 1.6.0 installer](releases/v1.6.0.md#archived-debian-package).
  After a successful rehearsal and approval, back up Netcup, update it
  and verify the app version, data and service health.
