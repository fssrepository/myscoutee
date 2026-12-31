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

## MSC-153

### Community priorities and provider selection

- [ ] **153.15** Revisit the Community questions from
  [153.12](reference/completed-tasks.md#msc-153). Decide how personal
  preferences, completed-work feedback and event matching should work in
  Community.

  - **Community Home.** Several offers from one provider share a single
    interest score. Rating their painting offer can overwrite the score
    given through their electrical work offer. Decide whether to keep one
    provider preference or save interest per offer and average it per
    provider. Clarify what the card and the Ratings list each represent.
  - **Cases and Tasks.** The service picker sorts by distance and shows
    neither personal interest nor past feedback. Service details show only
    the review count. Show completed-work feedback where people choose a
    provider or staff member, compare quotations and assign a person or
    accepted quotation to a task. Distinguish the actual worker from the
    listing owner. Decide how to display the review count, overall average
    and breakdown by quality, reliability, communication and value, and
    whether to show the viewer’s own preference separately.
  - **Base Community matching.** Service interest currently plays no role
    in case invitations. The base workspace allows priority matching for
    events. The default affinity settings give one-sided interest zero
    weight as relationship evidence. Decide whether mutual interest
    between a customer and a provider should influence event invitations
    or seating, and whether a provider has any reason to rate a customer.
  - **Community groups.** Removing the group type selector left the
    existing matching rules in place. Groups use announcements and votes,
    with priority invitations disabled and random mixing in Mingle and
    tournaments. Consider allowing Dating-style person priorities for
    group events independently of service ratings and community votes.
