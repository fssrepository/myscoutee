#!/bin/sh
set -eu

# Only validated literal app IDs and product names may enter nginx syntax.
directory=/etc/nginx/myscoutee-operator
target=/etc/nginx/landing.map
render() {
  jq -er '
    def entry:
      .defaultWorkspaceType as $type | .availableWorkspaceTypes as $types |
      if ($types | type == "array" and length > 0 and length <= 3
          and all(. == "dating" or . == "work" or . == "community")
          and (unique | length) == length and index($type) != null)
      then {defaultWorkspaceType: $type, availableWorkspaceTypes: $types} | tojson | @json
      else error("Invalid landing product selection") end;
    "default \(.default | entry);",
    ((.apps // {}) | to_entries[] |
      if (.key | test("^[A-Za-z0-9_-]+([.][A-Za-z0-9_-]+)*\\z"))
      then "\"~(?:^| )MyScouteeApp/\(.key | split(".") | join("[.]"))(?: |$)\" \(.value | entry);"
      else error("Invalid landing app ID") end)
  ' "$directory/landing.json" > "$target.tmp" && mv "$target.tmp" "$target"
}

if [ -f "$directory/landing.json" ]; then
  render
fi
inotifywait -qm -e close_write,moved_to --format '%f' "$directory" |
  while read -r name; do
    if [ "$name" = landing.json ] && render; then
      nginx -t && nginx -s reload
    fi
  done &
exec "$@"
