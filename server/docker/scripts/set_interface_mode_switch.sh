#!/usr/bin/env bash
set -euo pipefail

# Installed stack: ./set_interface_mode_switch.sh off
# Dev: MONGO_CONTAINER=myscoutee-dev-mongodb ./set_interface_mode_switch.sh on
if [[ $# != 1 || ( $1 != on && $1 != off ) ]]; then
  echo "Usage: $0 on|off" >&2
  exit 2
fi

docker exec -i -e "INTERFACE_MODE_SWITCH=$1" "${MONGO_CONTAINER:-mongodb}" \
  mongosh --quiet --nodb --file /dev/stdin <<'MONGO'
const enabled = process.env.INTERFACE_MODE_SWITCH === 'on';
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
    $set: { interfaceModeSwitchEnabled: enabled }
  });
  if (result.matchedCount !== 1) throw new Error('Missing configuration in ' + name);
  print(name + ': Lite/Advanced switch ' + (enabled ? 'on' : 'off'));
}
MONGO
