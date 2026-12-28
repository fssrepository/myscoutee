#!/usr/bin/env bash
set -euo pipefail

# Installed stack: ./set_interface_mode_switch.sh off
# Dev: MONGO_CONTAINER=myscoutee-dev-mongodb ./set_interface_mode_switch.sh on
# Fresh dev: MONGO_CONTAINER=myscoutee-dev-mongodb ./set_interface_mode_switch.sh workspaces dating work community
# Installed stack: ./set_interface_mode_switch.sh workspaces dating
case "${1:-}" in
  on|off) [[ $# == 1 ]] || exit 2 ;;
  workspaces)
    shift
    if (( $# == 0 )); then echo 'Enable at least one workspace' >&2; exit 2; fi
    for kind in "$@"; do
      case "$kind" in dating|work|community) ;; *) echo "Invalid workspace: $kind" >&2; exit 2 ;; esac
    done ;;
  *) echo "Usage: $0 on|off | workspaces [dating] [work] [community]" >&2; exit 2 ;;
esac

docker exec -i -e "INTERFACE_MODE_SWITCH=$*" "${MONGO_CONTAINER:-mongodb}" \
  mongosh --quiet --nodb --file /dev/stdin <<'MONGO'
const input = process.env.INTERFACE_MODE_SWITCH;
const patch = ['on', 'off'].includes(input)
  ? { interfaceModeSwitchEnabled: input === 'on' }
  : { enabledWorkspaceTypes: ['dating', 'work', 'community'].filter(type => input.split(' ').includes(type)) };
const names = new Set([process.env.MONGO_APP_DATABASE]);
if (process.env.MONGO_IMPORT_ALL_SEED_DATABASES === 'true') {
  names.add(process.env.MONGO_DEMO_DATABASE || 'demo_db');
}
const key = { _id: 'deployment-configuration' };
const targets = [];
for (const name of names) {
  if (!name) throw new Error('Missing MONGO_APP_DATABASE');
  const target = new Mongo().getDB(name);
  if (!target.auth(process.env.MONGO_APP_USERNAME, process.env.MONGO_APP_PASSWORD).ok) {
    throw new Error('Cannot authenticate to ' + name);
  }
  const configs = target.getCollection('deploymentConfigurations');
  if (!configs.findOne(key, { _id: 1 })) {
    throw new Error('Missing deployment configuration in ' + name);
  }
  targets.push({ name, configs });
}
for (const { name, configs } of targets) {
  const result = configs.updateOne(key, {
    $set: patch
  });
  if (result.matchedCount !== 1) throw new Error('Missing configuration in ' + name);
  print(name + ': ' + JSON.stringify(patch));
}
MONGO
