# MongoDB release migrations

The initial import includes the complete 1.5.2 baseline. The scripts and
inputs for older installations are archived at the v1.5.2 Git tag.

Each later release that changes the database has one `X.Y.Z/migrate.js` file
and immutable inputs under `X.Y.Z/seeds/`. Keep its changes in the fresh
MongoDB import as well. A fresh database declares its current release in
`deploymentConfigurations.schemaVersion` and skips earlier steps.

The shared runner recognizes the previous numeric value 5 as 1.5.2.
It records the release and checksums in `schemaMigrations` after the
step succeeds, then advances the configuration. Preserve existing receipts.
Make each operation safe to retry after an interrupted release.

The 1.6.0 step adds list indexes and missing server translations. Existing
messages for the same key and language keep their text.

The 1.6.1 step updates the 48 featured translations whose published text
still matches 1.6.0. It preserves local edits and visibility. The same step
keeps the original `v1` keys for all four Dating covers. The media runner
replaces only verified seed bytes, preserving custom objects. It removes
superseded files only after both databases reference the shipped covers.

The 1.6.2 step clears the repeated child safety introduction from the summary
when the full text already opens the section. It preserves the body, consent
IDs and operator-edited revisions in all three workspaces.

The 1.6.2 step normalizes current and pre-deletion visibility for accounts
and workspace profiles. It preserves lifecycle states and uses public
visibility when the old host marker held no separate visibility.
These profiles start with Game off. Other profiles default to Game on.
The weekly defaults enable new contacts and leave repeat meetings opt-in.

The 1.6.2 migration also moves guide fields, archives superseded system
explanations and updates the visibility caption in four languages. The
revision hashes cover the original 1.6.1 documents with sorted object keys.
Edited guides and translations keep their content. The retired Community
services screen has no replacement guide. The Template shares field updates
but has its own unchanged explanations and server captions.
