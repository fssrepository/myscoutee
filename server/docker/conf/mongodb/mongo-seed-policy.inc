# Project-owned collection policy. Sourced by mongo_import.sh; not a Mongo entrypoint.
# Keep product migrations and indexes here; the import engine is shared.

allowed_collections_by_db="${MONGO_IMPORT_ALLOWED_COLLECTIONS_BY_DB:-demo_db:*;e2e_db:*;myscoutee_db:countryPartitions,i18n_bundles,i18n_messages,ideaPosts,landingSlides,helpCenterRevisions,helpCenterGuideFields,adminUsers,appSettings,notificationRuleConfigs,emailTemplates,emailCampaignRules,notificationTemplates,scheduledMessageTasks,affinityConfigs,adminWorkerSignals,affinityAdminSignalOutbox,eventAdminSignalOutbox,notificationAdminSignalOutbox,affinityAdminSignalOutboxRetries,eventAdminSignalOutboxRetries,notificationAdminSignalOutboxRetries,integrationWebhookRetries,mediaDeletionRetries,mediaDeletions,adminStats,adminMonitoring,accessPolicyDefinitions,operatorRegistryEndpoints,paymentProviders,communityProviders,communityGroups,deploymentConfigurations,exchangeRates;production_db:countryPartitions,i18n_bundles,i18n_messages,ideaPosts,landingSlides,helpCenterRevisions,helpCenterGuideFields,adminUsers,appSettings,notificationRuleConfigs,emailTemplates,emailCampaignRules,notificationTemplates,scheduledMessageTasks,affinityConfigs,adminWorkerSignals,affinityAdminSignalOutbox,eventAdminSignalOutbox,notificationAdminSignalOutbox,affinityAdminSignalOutboxRetries,eventAdminSignalOutboxRetries,notificationAdminSignalOutboxRetries,integrationWebhookRetries,mediaDeletionRetries,mediaDeletions,adminStats,adminMonitoring,accessPolicyDefinitions,operatorRegistryEndpoints,paymentProviders,communityProviders,communityGroups,deploymentConfigurations,exchangeRates}"

declare -A seed_import_handlers=(
  [adminWorkerSignals]=import_insert_only_seed
  [affinityAdminSignalOutbox]=import_insert_only_seed
  [eventAdminSignalOutbox]=import_insert_only_seed
  [notificationAdminSignalOutbox]=import_insert_only_seed
  [affinityAdminSignalOutboxRetries]=import_insert_only_seed
  [eventAdminSignalOutboxRetries]=import_insert_only_seed
  [notificationAdminSignalOutboxRetries]=import_insert_only_seed
  [integrationWebhookRetries]=import_insert_only_seed
  [mediaDeletionRetries]=import_insert_only_seed
  [mediaDeletions]=import_insert_only_seed
  [appSettings]=import_app_settings_seed
  [exchangeRates]=import_exchange_rate_seed
  [deploymentConfigurations]=import_deployment_configuration_seed
)

clear_collection() {
  local target_db="$1"
  local collection_name="$2"
  local clear_command="db.getCollection('${collection_name}').deleteMany({})"

  if [ "${collection_name}" = "helpCenterRevisions" ] || [ "${collection_name}" = "helpCenterGuideFields" ]; then
    clear_command="db.getCollection('${collection_name}').drop()"
  fi

  mongosh \
    --host "${mongo_host}" \
    --port "${mongo_port}" \
    --username "${mongo_username}" \
    --password "${mongo_password}" \
    --authenticationDatabase "${target_db}" \
    --quiet \
    "${target_db}" \
    --eval "${clear_command}" >/dev/null
}

collection_should_replace_on_import() {
  local collection_name="$1"

  if [ "${collection_name}" = "adminUsers" ] \
      || [ "${collection_name}" = "appSettings" ] \
      || [ "${collection_name}" = "deploymentConfigurations" ] \
      || [ "${collection_name}" = "adminWorkerSignals" ] \
      || [ "${collection_name}" = "affinityAdminSignalOutbox" ] \
      || [ "${collection_name}" = "eventAdminSignalOutbox" ] \
      || [ "${collection_name}" = "notificationAdminSignalOutbox" ] \
      || [ "${collection_name}" = "affinityAdminSignalOutboxRetries" ] \
      || [ "${collection_name}" = "eventAdminSignalOutboxRetries" ] \
      || [ "${collection_name}" = "notificationAdminSignalOutboxRetries" ] \
      || [ "${collection_name}" = "integrationWebhookRetries" ] \
      || [ "${collection_name}" = "mediaDeletionRetries" ] \
      || [ "${collection_name}" = "mediaDeletions" ] \
      || [ "${collection_name}" = "exchangeRates" ]; then
    return 1
  fi

  [ "${replace_collections}" = "true" ] \
    || [ "${collection_name}" = "helpCenterRevisions" ] \
    || [ "${collection_name}" = "helpCenterGuideFields" ]
}

target_collection_name() {
  local collection_name="$1"

  if [ "${collection_name}" = "adminUsers" ]; then
    printf '%s\n' "users"
    return 0
  fi

  printf '%s\n' "${collection_name}"
}


import_exchange_rate_seed() {
  import_insert_only_seed "$1" "$2"
}

import_insert_only_seed() {
  local target_db="$1"
  local jsonfile="$2"

  # Payment snapshots refer to this immutable observation by ID. Reimport must
  # preserve its original basis and every subsequently downloaded daily rate.
  MONGO_EXCHANGE_SEED_PATH="${jsonfile}" mongosh \
    --host "${mongo_host}" --port "${mongo_port}" \
    --username "${mongo_username}" --password "${mongo_password}" \
    --authenticationDatabase "${target_db}" --quiet "${target_db}" --eval '
const seeds = EJSON.parse(require("fs").readFileSync(process.env.MONGO_EXCHANGE_SEED_PATH, "utf8"));
for (const seed of seeds) {
  db.getCollection(require("path").basename(process.env.MONGO_EXCHANGE_SEED_PATH, ".json")).updateOne(
    { _id: seed._id }, { $setOnInsert: seed }, { upsert: true }
  );
}
' >/dev/null
}

import_app_settings_seed() {
  import_singleton_seed "$1" "$2" appSettings app-settings-global
}

import_deployment_configuration_seed() {
  local target_db="$1"
  local jsonfile="$2"

  import_singleton_seed "${target_db}" "${jsonfile}" deploymentConfigurations deployment-configuration
}

ensure_collection_versions() {
  local target_db="$1"
  local collection_name="$2"

  case "${collection_name}" in
    assets|events|feedbackStates)
      # A seed sync can run after the owner's startup migration. Imported
      # documents must remain existing entities for Spring Data @Version.
      mongosh \
        --host "${mongo_host}" --port "${mongo_port}" \
        --username "${mongo_username}" --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" --quiet "${target_db}" \
        --eval "db.getCollection('${collection_name}').updateMany(
          { version: { \$exists: false } },
          { \$set: { version: NumberLong('0') } }
        )" >/dev/null
      ;;
  esac
}

ensure_collection_indexes() {
  local target_db="$1"
  local collection_name="$2"

  case "${collection_name}" in
    mediaDeletions)
      mongosh --host "${mongo_host}" --port "${mongo_port}" \
        --username "${mongo_username}" --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" --quiet "${target_db}" \
        --eval "db.getCollection('mediaDeletions').createIndex({retryTaskId:1,status:1},{name:'media_deletion_retry_batch'}); db.getCollection('mediaDeletions').createIndex({status:1,nextAttemptAt:1},{name:'media_deletion_handoff_due'}); db.getCollection('mediaDeletions').createIndex({baseGroupId:1,status:1,nextAttemptAt:1,_id:1},{name:'media_deletion_due_v1'});" >/dev/null
      ;;

    mediaDeletionRetries|integrationWebhookRetries|affinityAdminSignalOutboxRetries|eventAdminSignalOutboxRetries|notificationAdminSignalOutboxRetries)
      mongosh --host "${mongo_host}" --port "${mongo_port}" \
        --username "${mongo_username}" --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" --quiet "${target_db}" \
        --eval "db.getCollection('${collection_name}').createIndex({operation:1,status:1,nextAttemptAt:1,_id:1},{name:'outbound_retry_due'}); db.getCollection('${collection_name}').createIndex({operation:1,reportAt:1,_id:1},{name:'outbound_retry_report_due'});" >/dev/null
      ;;

    accountDeletionWarnings)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "db.getCollection('accountDeletionWarnings').createIndex({ userId: 1 }, { name: 'account_warning_user' });" >/dev/null
      ;;
    integrationTokens|mcpOAuthClients|mcpAuthorizations|mcpEventSubscriptions|integrationWebhookDeliveries)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('integrationTokens').createIndex({ tokenHash: 1 }, { name: 'integration_token_hash', unique: true });
db.getCollection('integrationTokens').createIndex({ ownerUserId: 1, createdAtIso: -1 }, { name: 'integration_token_owner_created' });
db.getCollection('mcpOAuthClients').createIndex({ createdAt: 1 }, { name: 'createdAt' });
db.getCollection('mcpOAuthClients').createIndex({ expiresAt: 1 }, { name: 'expiresAt', expireAfterSeconds: 0 });
db.getCollection('mcpAuthorizations').createIndex({ clientId: 1 }, { name: 'clientId' });
db.getCollection('mcpAuthorizations').createIndex({ accessHash: 1 }, { name: 'accessHash' });
db.getCollection('mcpAuthorizations').createIndex({ refreshHash: 1 }, { name: 'refreshHash' });
db.getCollection('mcpAuthorizations').createIndex({ expiresAt: 1 }, { name: 'expiresAt', expireAfterSeconds: 0 });
db.getCollection('mcpEventSubscriptions').createIndex({ ownerUserId: 1, name: 1, resourceId: 1, enabled: 1 }, { name: 'mcp_events_owner_event' });
db.getCollection('mcpEventSubscriptions').createIndex({ ownerUserId: 1, tokenId: 1, clientId: 1, callbackUrl: 1 }, { name: 'mcp_events_callback' });
db.getCollection('mcpEventSubscriptions').createIndex({ ownerUserId: 1, enabled: 1, expiresAt: 1 }, { name: 'mcp_events_owner_active' });
db.getCollection('mcpEventSubscriptions').createIndex({ deleteAfter: 1 }, { name: 'deleteAfter', expireAfterSeconds: 0 });
db.getCollection('integrationWebhookDeliveries').createIndex({ protocol: 1, status: 1, ownerUserId: 1 }, { name: 'integration_delivery_protocol_status' });
db.getCollection('integrationWebhookDeliveries').createIndex({ status: 1, nextAttemptAtIso: 1, createdAtIso: 1 }, { name: 'integration_webhook_delivery_due' });
db.getCollection('integrationWebhookDeliveries').createIndex({ deleteAfter: 1 }, { name: 'deleteAfter', expireAfterSeconds: 0 });
" >/dev/null
      ;;
    users)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('users').createIndex({ syncKey: 1 }, { name: 'users_sync_key', unique: true, sparse: true });
db.getCollection('users').createIndex({ userId: 1 }, { name: 'users_user_id', unique: true });
db.getCollection('users').createIndex({ email: 1 }, { name: 'users_email', unique: true, sparse: true });
db.getCollection('users').createIndex({ partitionKey: 1 }, { name: 'users_partition_key', sparse: true });
db.getCollection('users').createIndex({ profileStatus: 1 }, { name: 'users_profile_status' });
db.getCollection('users').createIndex({ profileStatus: 1, deletedAtIso: 1 }, { name: 'users_profile_status_deleted' });
db.getCollection('users').createIndex({ hostTier: 1 }, { name: 'users_host_tier' });
db.getCollection('users').createIndex({ name: 1, userId: 1 }, { name: 'users_name_user_id', collation: { locale: 'en', strength: 2 } });
" >/dev/null
      ;;
    userRates)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('userRates').createIndex({ syncKey: 1 }, { name: 'user_rate_sync_key', unique: true, sparse: true });
db.getCollection('userRates').createIndex({ ownerUserId: 1, mode: 1, updatedDate: -1 }, { name: 'user_rate_owner_mode_updated_v2' });
db.getCollection('userRates').createIndex({ relatedUserId: 1, updatedDate: -1 }, { name: 'user_rate_primary_lookup_v2' });
db.getCollection('userRates').createIndex({ secondaryRelatedUserId: 1, updatedDate: -1 }, { name: 'user_rate_secondary_lookup_v2', sparse: true });
db.getCollection('userRates').createIndex({ ownerUserId: 1, relatedUserId: 1, secondaryRelatedUserId: 1, mode: 1 }, { name: 'user_rate_owner_primary_mode_v2' });
db.getCollection('userRates').createIndex({ ownerUserId: 1, mode: 1, relatedUserId: 1, secondaryRelatedUserId: 1, campaignId: 1 }, { name: 'user_rate_owner_mode_target_campaign_unique_v2', unique: true });
if (db.getCollection('userRates').getIndexes().some(index => index.name === 'user_rate_owner_mode_target_unique_v1')) {
  db.getCollection('userRates').dropIndex('user_rate_owner_mode_target_unique_v1');
}
db.getCollection('userRates').createIndex({ relatedUserId: 1, secondaryRelatedUserId: 1, mode: 1 }, { name: 'user_rate_pair_lookup_v2' });
db.getCollection('userRates').createIndex({ scoreGiven: 1, updatedDate: 1, createdDate: 1, ownerUserId: 1 }, { name: 'user_rate_qmau_window' });
" >/dev/null
      ;;
    appSettings)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('appSettings').createIndex({ settingsKey: 1 }, { name: 'app_settings_key', unique: true });
" >/dev/null
      ;;
    notificationRuleConfigs)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('notificationRuleConfigs').updateMany(
  { 'runState.scheduleStartsAtIso': '' }, { \$set: { 'runState.scheduleStartsAtIso': new Date().toISOString() } }
);
db.getCollection('notificationRuleConfigs').createIndex({ syncKey: 1 }, { name: 'notification_rule_config_sync_key', unique: true, sparse: true });
db.getCollection('notificationRuleConfigs').createIndex({ baseGroupId: 1, ruleKey: 1 }, { name: 'notification_rule_group_key', unique: true });
if (db.getCollection('notificationRuleConfigs').getIndexes().some(index => index.name === 'notification_rule_config_rule_key')) db.getCollection('notificationRuleConfigs').dropIndex('notification_rule_config_rule_key');
" >/dev/null
      ;;
    emailTemplates)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('emailTemplates').createIndex({ syncKey: 1 }, { name: 'email_template_sync_key', unique: true, sparse: true });
db.getCollection('emailTemplates').createIndex({ baseGroupId: 1, templateKey: 1 }, { name: 'email_template_key_group', unique: true });
if (db.getCollection('emailTemplates').getIndexes().some(index => index.name === 'email_template_key')) db.getCollection('emailTemplates').dropIndex('email_template_key');
" >/dev/null
      ;;
    emailCampaignRules)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('emailCampaignRules').createIndex({ syncKey: 1 }, { name: 'email_campaign_rule_sync_key', unique: true, sparse: true });
db.getCollection('emailCampaignRules').createIndex({ baseGroupId: 1, ruleKey: 1 }, { name: 'email_campaign_rule_key_group', unique: true });
if (db.getCollection('emailCampaignRules').getIndexes().some(index => index.name === 'email_campaign_rule_key')) db.getCollection('emailCampaignRules').dropIndex('email_campaign_rule_key');
db.getCollection('emailCampaignRules').createIndex({ enabled: 1, priority: -1 }, { name: 'email_campaign_rule_enabled_priority' });
" >/dev/null
      ;;
    notificationTemplates)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('notificationTemplates').createIndex({ syncKey: 1 }, { name: 'notification_template_sync_key', unique: true, sparse: true });
db.getCollection('notificationTemplates').createIndex({ baseGroupId: 1, templateKey: 1 }, { name: 'notification_template_key_group', unique: true });
if (db.getCollection('notificationTemplates').getIndexes().some(index => index.name === 'notification_template_key')) db.getCollection('notificationTemplates').dropIndex('notification_template_key');
" >/dev/null
      ;;
    userNotifications)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('userNotifications').createIndex({ syncKey: 1 }, { name: 'user_notifications_sync_key', unique: true, sparse: true });
db.getCollection('userNotifications').createIndex({ recipientUserId: 1, readAtIso: 1, createdDate: -1, _id: -1 }, { name: 'user_notifications_recipient_read_created' });
db.getCollection('userNotifications').createIndex({ recipientUserId: 1, createdDate: -1, _id: -1 }, { name: 'user_notifications_recipient_created' });
db.getCollection('userNotifications').createIndex({ sourceType: 1, sourceId: 1, createdDate: -1 }, { name: 'user_notifications_source_created' });
db.getCollection('userNotifications').createIndex({ recipientUserId: 1, kind: 1, sourceType: 1, sourceId: 1, readAtIso: 1 }, { name: 'user_notifications_recipient_kind_source' });
" >/dev/null
      ;;
    scheduledMessageTasks)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('scheduledMessageTasks').createIndex({ syncKey: 1 }, { name: 'scheduled_message_task_sync_key', unique: true, sparse: true });
db.getCollection('scheduledMessageTasks').createIndex({ taskKey: 1 }, { name: 'scheduled_message_task_key', unique: true });
db.getCollection('scheduledMessageTasks').createIndex({ status: 1, dueAtIso: 1 }, { name: 'scheduled_message_task_status_due' });
db.getCollection('affinityRecomputeTasks').createIndex({ baseGroupId: 1, status: 1, availableAtIso: 1 }, { name: 'affinity_recompute_group_status_available' });
db.getCollection('notificationOutbox').createIndex({ baseGroupId: 1, status: 1, nextRetryAt: 1, createdDate: 1 }, { name: 'notification_outbox_group_status_retry' });
db.getCollection('scheduledMessageTasks').createIndex({ baseGroupId: 1, status: 1, dueAtIso: 1 }, { name: 'scheduled_message_group_status_due' });
" >/dev/null
      ;;
    affinityConfigs)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('affinityConfigs').createIndex({ active: 1, version: -1 }, { name: 'affinity_config_active_version' });
db.getCollection('affinityConfigs').createIndex({ key: 1, version: -1 }, { name: 'affinity_config_key_version', unique: true });
" >/dev/null
      ;;
    adminStats)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminStats').createIndex({ statsKey: 1 }, { name: 'admin_stats_key', unique: true });
" >/dev/null
      ;;
    adminMonitoring)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminMonitoring').createIndex({ monitoringKey: 1 }, { name: 'admin_monitoring_key', unique: true });
" >/dev/null
      ;;
    userFilterPreferences)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('userFilterPreferences').createIndex({ syncKey: 1 }, { name: 'user_filter_preferences_sync_key', unique: true, sparse: true });
db.getCollection('userFilterPreferences').createIndex({ userId: 1 }, { name: 'user_filter_preferences_user', unique: true });
" >/dev/null
      ;;
    assets)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('assets').createIndex({ syncKey: 1 }, { name: 'asset_sync_key', unique: true, sparse: true });
db.getCollection('assets').createIndex({ assetId: 1 }, { name: 'asset_logical_id' });
db.getCollection('assets').createIndex({ ownerUserId: 1, assetId: 1 }, { name: 'asset_owner_asset_id', unique: true });
db.getCollection('assets').createIndex({ ownerUserId: 1, updatedDate: -1 }, { name: 'asset_owner_updated' });
" >/dev/null
      ;;
    assetRequests)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('assetRequests').createIndex({ status: 1, requestedAtIso: 1, userId: 1 }, { name: 'asset_request_qmau_booking_window' });
" >/dev/null
      ;;
    activityMembers)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('activityMembers').createIndex({ ownerType: 1, ownerId: 1, status: 1, actionAtIso: -1, userId: 1 }, { name: 'activity_member_parent_page' });
db.getCollection('activityMembers').createIndex({ syncKey: 1 }, { name: 'activity_member_sync_key', unique: true, sparse: true });
db.getCollection('activityMembers').createIndex({ ownerType: 1, ownerId: 1, userId: 1 }, { name: 'activity_member_owner_user', unique: true });
db.getCollection('activityMembers').createIndex({ ownerType: 1, ownerId: 1, actionAtIso: -1 }, { name: 'activity_member_owner_action' });
db.getCollection('activityMembers').createIndex({ ownerType: 1, ownerId: 1, status: 1, actionAtIso: -1 }, { name: 'activity_member_owner_status' });
db.getCollection('activityMembers').createIndex({ ownerType: 1, userId: 1, actionAtIso: -1 }, { name: 'activity_member_user_action' });
db.getCollection('activityMembers').createIndex({ ownerType: 1, status: 1, requestKind: 1 }, { name: 'activity_member_status_request' });
db.getCollection('activityMembers').createIndex({ ownerType: 1, status: 1, actionAtIso: 1, userId: 1 }, { name: 'activity_member_qmau_join' });
" >/dev/null
      ;;
    activityResources)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('activityResources').createIndex({ syncKey: 1 }, { name: 'activity_resource_sync_key', unique: true, sparse: true });
db.getCollection('activityResources').createIndex({ recordId: 1 }, { name: 'activity_resource_record_id', unique: true });
db.getCollection('activityResources').createIndex({ ownerId: 1, subEventId: 1, assetOwnerUserId: 1 }, { name: 'activity_resource_active_owner_subevent_asset_owner', unique: true, partialFilterExpression: { status: 'A' } });
db.getCollection('activityResources').createIndex({ assetOwnerUserId: 1, ownerId: 1 }, { name: 'activity_resource_owner_key' });
" >/dev/null
      ;;
    activitySubEventStageRuntime)
      mongosh --host "${mongo_host}" --port "${mongo_port}" \
        --username "${mongo_username}" --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" --quiet "${target_db}" \
        --eval "
db.getCollection('activitySubEventStageRuntime').createIndex({ ownerId: 1 }, { name: 'activity_subevent_stage_runtime_owner' });
" >/dev/null
      ;;
    communityAnnouncements)
      mongosh --host "${mongo_host}" --port "${mongo_port}" \
        --username "${mongo_username}" --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" --quiet "${target_db}" \
        --eval "
db.getCollection('communityAnnouncements').createIndex({ communityId: 1, status: 1, publishedAtIso: -1, createdAtIso: -1, _id: 1 }, { name: 'announcement_group_status_page' });
db.getCollection('communityAnnouncements').createIndex({ communityId: 1, status: 1, voting: 1, publishedAtIso: -1, createdAtIso: -1, _id: 1 }, { name: 'announcement_group_status_voting_date' });
" >/dev/null
      ;;
    chats)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('chats').createIndex({ ownerUserId: 1, id: 1 }, { name: 'chat_owner_public_id', unique: true });
db.getCollection('chats').createIndex({ id: 1 }, { name: 'chat_public_id_lookup' });
db.getCollection('chats').createIndex({ ownerUserId: 1, dateIso: -1, id: 1 }, { name: 'chat_owner_date_id' });
db.getCollection('chats').createIndex({ ownerUserId: 1, dateIso: -1, id: 1 }, { name: 'chat_active_owner_date_id', partialFilterExpression: { archivedAtIso: null } });
db.getCollection('chats').createIndex({ ownerUserId: 1, unread: -1, dateIso: -1, id: 1 }, { name: 'chat_owner_relevance' });
db.getCollection('chats').createIndex({ memberIds: 1, dateIso: -1 }, { name: 'chat_member_date' });
db.getCollection('chats').createIndex({ channelType: 1, dateIso: -1 }, { name: 'chat_channel_date' });
db.getCollection('chats').createIndex({ ownerId: 1, channelType: 1 }, { name: 'chat_resource_channel' });
" >/dev/null
      ;;
    chatMessages)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('chatMessages').createIndex({ chatId: 1, id: 1 }, { name: 'chat_message_lookup', unique: true });
db.getCollection('chatMessages').createIndex({ chatId: 1, sentAtIso: -1, id: -1 }, { name: 'chat_message_page_desc' });
db.getCollection('chatMessages').createIndex({ messageSenderUserIds: 1, sentAtIso: -1 }, { name: 'chat_message_sender_date' });
db.getCollection('chatMessages').createIndex({ messageReadByUserIds: 1, sentAtIso: -1 }, { name: 'chat_message_reader_date' });
db.getCollection('chatMessages').createIndex({ messageReactionUserIds: 1, sentAtIso: -1 }, { name: 'chat_message_reaction_date' });
db.getCollection('chatMessages').createIndex({ messageAttachmentKeys: 1, sentAtIso: -1 }, { name: 'chat_message_attachment_date' });
db.getCollection('chatMessages').createIndex({ pollVoterUserIds: 1, sentAtIso: -1 }, { name: 'chat_poll_voter_date' });
db.getCollection('chatMessages').createIndex({ sentAtIso: 1, 'senderAvatar.id': 1, deletedAtIso: 1 }, { name: 'chat_message_qmau_window' });
" >/dev/null
      ;;
    events)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('events').deleteMany({
  \$or: [
    { generated: true },
    { parentEventId: { \$exists: true, \$nin: [null, ''] } }
  ]
});
db.getCollection('events').updateMany({}, {
  \$unset: {
    generated: '',
    parentEventId: '',
    slotTemplateId: '',
    upcomingSlots: ''
  }
});
db.getCollection('events').createIndex({ syncKey: 1 }, { name: 'event_sync_key', unique: true, sparse: true });
db.getCollection('events').createIndex({ ownerUserId: 1, type: 1, sourceId: 1 }, { name: 'event_owner_type_source', unique: true });
db.getCollection('events').createIndex({ ownerUserId: 1, type: 1, startAtIso: 1 }, { name: 'event_owner_type' });
db.getCollection('events').createIndex({ ownerUserId: 1, type: 1, status: 1, startAtIso: 1 }, { name: 'event_owner_type_status_start' });
db.getCollection('events').createIndex({ ownerUserId: 1, startAtIso: 1, sourceId: 1 }, { name: 'event_owner_start_source' });
db.getCollection('events').createIndex({ ownerUserId: 1, sourceId: 1 }, { name: 'event_owner_source' });
db.getCollection('events').createIndex({ parentEventId: 1, eventType: 1, sourceId: 1 }, { name: 'event_generated_by_parent', partialFilterExpression: { generated: true } });
db.getCollection('events').createIndex({ sourceId: 1, type: 1 }, { name: 'event_source_lookup' });
db.getCollection('events').createIndex({ sourceId: 1, startAtIso: 1, type: 1 }, { name: 'event_source_start_lookup' });
db.getCollection('events').createIndex({ status: 1, creatorUserId: 1, visibility: 1 }, { name: 'event_explore_visibility' });
db.getCollection('events').createIndex({ type: 1, status: 1, generated: 1, creatorUserId: 1, sourceId: 1 }, { name: 'event_explore_candidates_status' });
db.getCollection('events').createIndex({ type: 1, status: 1, generated: 1, published: 1, startAtIso: 1, sourceId: 1 }, { name: 'event_explore_feed_status' });
db.getCollection('events').createIndex({ expired: 1, endAtIso: 1, sourceId: 1 }, { name: 'event_expired_end' });
db.getCollection('events').createIndex({ expired: 1, startAtIso: 1, sourceId: 1 }, { name: 'event_expired_start' });
db.getCollection('events').createIndex({ locationGeo: '2dsphere' }, { name: 'event_location_geo' });
db.getCollection('events').createIndex({ status: 1, generated: 1, createdDate: 1, creatorUserId: 1 }, { name: 'event_qmau_host_window' });
" >/dev/null
      ;;
    userExperienceProfiles)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('userExperienceProfiles').createIndex({ userId: 1 }, { name: 'user_experience_profiles_user_id', unique: true });
" >/dev/null
      ;;
    navigatorContacts)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('navigatorContacts').createIndex({ userId: 1 }, { name: 'navigator_contacts_user_id', unique: true });
" >/dev/null
      ;;
    operatorRegistryEndpoints)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('operatorRegistryEndpoints').createIndex({ enabled: 1, sortOrder: 1, label: 1, _id: 1 }, { name: 'operator_registry_endpoint_enabled_sort' });
db.getCollection('operatorRegistryEndpoints').createIndex({ baseUrl: 1, registryScope: 1 }, { name: 'operator_registry_endpoint_base_scope', unique: true });
" >/dev/null
      ;;
    paymentProviders)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('paymentProviders').createIndex({ enabled: 1, sortOrder: 1, label: 1, _id: 1 }, { name: 'payment_provider_enabled_sort' });
" >/dev/null
      ;;
    communityProviders)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('communityProviders').createIndex({ enabled: 1, sortOrder: 1, name: 1, _id: 1 }, { name: 'community_provider_enabled_sort' });
" >/dev/null
      ;;
    savedPaymentMethods)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('savedPaymentMethods').createIndex({ userId: 1, status: 1, createdAtIso: -1 }, { name: 'saved_payment_method_user_status_created' });
db.getCollection('savedPaymentMethods').createIndex({ status: 1, expiryKey: 1, expiredNotifiedAtIso: 1 }, { name: 'saved_payment_method_expiry_scan' });
db.getCollection('savedPaymentMethods').createIndex({ userId: 1, artworkKey: 1, status: 1 }, { name: 'saved_payment_method_user_art_status' });
db.getCollection('savedPaymentMethods').createIndex({ registrationId: 1 }, { name: 'saved_payment_method_registration', unique: true, sparse: true });
" >/dev/null
      ;;
    payments)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('payments').createIndex({ status: 1, provider: 1, auditKind: 1, createdDate: 1, _id: 1 }, { name: 'payment_revenue_period_scan' });
" >/dev/null
      ;;
    revenueReportOutbox)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('revenueReportOutbox').createIndex({ deploymentId: 1, period: 1, revision: 1 }, { name: 'revenue_outbox_deployment_period_revision', unique: true });
db.getCollection('revenueReportOutbox').createIndex({ deploymentId: 1, status: 1, nextRetryAt: 1, period: 1, revision: 1 }, { name: 'revenue_outbox_delivery' });
db.getCollection('revenueReportOutbox').createIndex({ idempotencyKey: 1 }, { name: 'revenue_outbox_idempotency', unique: true });
" >/dev/null
      ;;
    qualifiedMauReportOutbox)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('qualifiedMauReportOutbox').createIndex({ deploymentId: 1, period: 1, revision: 1 }, { name: 'qmau_outbox_deployment_period_revision', unique: true });
db.getCollection('qualifiedMauReportOutbox').createIndex({ deploymentId: 1, status: 1, nextRetryAt: 1, period: 1, revision: 1 }, { name: 'qmau_outbox_delivery' });
db.getCollection('qualifiedMauReportOutbox').createIndex({ idempotencyKey: 1 }, { name: 'qmau_outbox_idempotency', unique: true });
" >/dev/null
      ;;
    feedbackStates)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('feedbackStates').createIndex({ syncKey: 1 }, { name: 'feedback_state_sync_key', unique: true, sparse: true });
db.getCollection('feedbackStates').createIndex({ viewerUserId: 1, eventId: 1 }, { name: 'feedback_state_user_event', unique: true });
db.getCollection('feedbackStates').createIndex({ viewerUserId: 1, updatedDate: -1 }, { name: 'feedback_state_user_updated' });
db.getCollection('feedbackStates').createIndex({ eventId: 1, updatedDate: -1 }, { name: 'feedback_state_event_updated' });
db.getCollection('feedbackStates').createIndex({ removed: 1, submittedAtIso: 1, viewerUserId: 1, eventId: 1 }, { name: 'feedback_state_qmau_window' });
" >/dev/null
      ;;
    feedbackAnswers)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('feedbackAnswers').createIndex({ syncKey: 1 }, { name: 'feedback_answer_sync_key', unique: true, sparse: true });
db.getCollection('feedbackAnswers').createIndex({ viewerUserId: 1, eventId: 1, cardId: 1 }, { name: 'feedback_answer_user_event_card', unique: true });
db.getCollection('feedbackAnswers').createIndex({ viewerUserId: 1, eventId: 1 }, { name: 'feedback_answer_user_event' });
db.getCollection('feedbackAnswers').createIndex({ viewerUserId: 1, eventId: 1, submittedAtIso: -1 }, { name: 'feedback_answer_user_event_submitted' });
db.getCollection('feedbackAnswers').createIndex({ eventId: 1, submittedAtIso: -1 }, { name: 'feedback_answer_event_submitted' });
db.getCollection('feedbackAnswers').createIndex({ targetUserId: 1, submittedAtIso: -1 }, { name: 'feedback_answer_target_user_submitted' });
" >/dev/null
      ;;
    ideaPosts)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('ideaPosts').createIndex({ contentKey: 1, lang: 1 }, { name: 'idea_post_content_lang', unique: true });
db.getCollection('ideaPosts').createIndex({ lang: 1, submittedAtIso: -1 }, { name: 'idea_post_lang_submitted' });
db.getCollection('ideaPosts').createIndex({ lang: 1, published: 1, submittedAtIso: -1 }, { name: 'idea_post_lang_published_submitted' });
db.getCollection('ideaPosts').createIndex({ lang: 1, published: 1, submittedAtIso: -1, _id: -1 }, { name: 'idea_post_public_page' });
db.getCollection('ideaPosts').createIndex({ lang: 1, published: 1, featured: 1, submittedAtIso: -1, _id: -1 }, { name: 'idea_post_public_featured_preview' });
db.getCollection('ideaPosts').createIndex({ published: 1, submittedAtIso: -1 }, { name: 'idea_post_published_submitted' });
db.getCollection('ideaPosts').createIndex({ featured: 1, published: 1, submittedAtIso: -1 }, { name: 'idea_post_featured_submitted' });
db.getCollection('ideaPosts').createIndex({ trashed: 1, submittedAtIso: -1 }, { name: 'idea_post_trashed_submitted' });
" >/dev/null
      ;;
    privacyConsents)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('privacyConsents').createIndex({ userId: 1, revisionId: 1 }, { name: 'privacy_consent_user_revision', unique: true });
db.getCollection('privacyConsents').createIndex({ userId: 1 }, { name: 'privacy_consent_user' });
db.getCollection('privacyConsents').createIndex({ revisionId: 1 }, { name: 'privacy_consent_revision' });
" >/dev/null
      ;;
    i18n_bundles)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('i18n_bundles').createIndex({ lang: 1 }, { name: 'i18n_bundles_lang', unique: true });
" >/dev/null
      ;;
    i18n_messages)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('i18n_messages').createIndex({ key: 1, lang: 1 }, { name: 'i18n_messages_key_lang', unique: true });
" >/dev/null
      ;;
    userAffinityEdges)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('userAffinityEdges').createIndex({ pairKey: 1 }, { name: 'user_affinity_edge_pair_key', unique: true });
db.getCollection('userAffinityEdges').createIndex({ leftUserId: 1, rightUserId: 1 }, { name: 'user_affinity_edge_left_right', unique: true });
db.getCollection('userAffinityEdges').createIndex({ leftUserId: 1, edgeWeight: -1 }, { name: 'user_affinity_edge_left_weight' });
db.getCollection('userAffinityEdges').createIndex({ rightUserId: 1, edgeWeight: -1 }, { name: 'user_affinity_edge_right_weight' });
" >/dev/null
      ;;
    adminAffinityGraphLayouts)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminAffinityGraphLayouts').createIndex({ layoutVersion: 1 }, { name: 'admin_affinity_graph_layout_version', unique: true });
db.getCollection('adminAffinityGraphLayouts').createIndex({ generatedAtIso: 1 }, { name: 'admin_affinity_graph_layout_generated_at' });
" >/dev/null
      ;;
    adminAffinityGraphNodes)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1 }, { name: 'admin_affinity_graph_node_layout' });
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1, userId: 1 }, { name: 'admin_affinity_graph_node_layout_user', unique: true });
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1, tileZ: 1, tileX: 1, tileY: 1 }, { name: 'admin_affinity_graph_node_layout_tile' });
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1, x: 1, z: 1 }, { name: 'admin_affinity_graph_node_layout_position' });
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1, componentId: 1 }, { name: 'admin_affinity_graph_node_layout_component' });
db.getCollection('adminAffinityGraphNodes').createIndex({ layoutVersion: 1, centrality: -1 }, { name: 'admin_affinity_graph_node_layout_centrality' });
" >/dev/null
      ;;
    adminAffinityGraphEdges)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1 }, { name: 'admin_affinity_graph_edge_layout' });
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1, sourceUserId: 1, targetUserId: 1 }, { name: 'admin_affinity_graph_edge_layout_pair', unique: true });
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1, sourceUserId: 1 }, { name: 'admin_affinity_graph_edge_layout_source' });
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1, targetUserId: 1 }, { name: 'admin_affinity_graph_edge_layout_target' });
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1, componentId: 1, lodLevel: 1 }, { name: 'admin_affinity_graph_edge_layout_component_lod' });
db.getCollection('adminAffinityGraphEdges').createIndex({ layoutVersion: 1, weight: -1 }, { name: 'admin_affinity_graph_edge_layout_weight' });
" >/dev/null
      ;;
    adminAffinityGraphForests)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('adminAffinityGraphForests').createIndex({ layoutVersion: 1 }, { name: 'admin_affinity_graph_forest_layout' });
db.getCollection('adminAffinityGraphForests').createIndex({ layoutVersion: 1, componentId: 1 }, { name: 'admin_affinity_graph_forest_layout_component', unique: true });
db.getCollection('adminAffinityGraphForests').createIndex({ layoutVersion: 1, memberCount: -1 }, { name: 'admin_affinity_graph_forest_layout_size' });
" >/dev/null
      ;;
    helpCenterRevisions)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('helpCenterRevisions').createIndex({ baseGroupId: 1, documentType: 1, lang: 1, contextKey: 1, version: -1 }, { name: 'help_revision_group_document_lang_context_version', unique: true });
if (db.getCollection('helpCenterRevisions').getIndexes().some(index => index.name === 'help_revision_document_lang_context_version')) db.getCollection('helpCenterRevisions').dropIndex('help_revision_document_lang_context_version');
db.getCollection('helpCenterRevisions').createIndex({ baseGroupId: 1, documentType: 1, lang: 1, contextKey: 1, active: 1, version: -1 }, { name: 'help_revision_group_document_lang_context_active' });
db.getCollection('helpCenterRevisions').createIndex({ documentType: 1 }, { name: 'help_revision_document_type' });
db.getCollection('helpCenterRevisions').createIndex({ lang: 1 }, { name: 'help_revision_lang' });
db.getCollection('helpCenterRevisions').createIndex({ contextKey: 1 }, { name: 'help_revision_context_key' });
db.getCollection('helpCenterRevisions').createIndex({ active: 1 }, { name: 'help_revision_active' });
" >/dev/null
      ;;
    helpCenterGuideFields)
      mongosh \
        --host "${mongo_host}" \
        --port "${mongo_port}" \
        --username "${mongo_username}" \
        --password "${mongo_password}" \
        --authenticationDatabase "${target_db}" \
        --quiet \
        "${target_db}" \
        --eval "
db.getCollection('helpCenterGuideFields').createIndex({ screenKey: 1, id: 1 }, { name: 'help_guide_field_screen_id', unique: true });
db.getCollection('helpCenterGuideFields').createIndex({ screenKey: 1, order: 1 }, { name: 'help_guide_field_screen_order' });
" >/dev/null
      ;;
  esac
}

ensure_runtime_indexes() {
  local target_db="$1"

  ensure_collection_indexes "${target_db}" "affinityAdminSignalOutboxRetries"
  ensure_collection_indexes "${target_db}" "eventAdminSignalOutboxRetries"
  ensure_collection_indexes "${target_db}" "notificationAdminSignalOutboxRetries"
  ensure_collection_indexes "${target_db}" "integrationWebhookRetries"
  ensure_collection_indexes "${target_db}" "mediaDeletionRetries"
  ensure_collection_indexes "${target_db}" "mediaDeletions"
  # One invocation creates all integration indexes; no seed data.
  ensure_collection_indexes "${target_db}" "integrationTokens"
  ensure_collection_indexes "${target_db}" "accountDeletionWarnings"
  ensure_collection_indexes "${target_db}" "operatorRegistryEndpoints"
  ensure_collection_indexes "${target_db}" "paymentProviders"
  ensure_collection_indexes "${target_db}" "communityProviders"
  ensure_collection_indexes "${target_db}" "payments"
  ensure_collection_indexes "${target_db}" "savedPaymentMethods"
  ensure_collection_indexes "${target_db}" "revenueReportOutbox"
  ensure_collection_indexes "${target_db}" "qualifiedMauReportOutbox"
  ensure_collection_indexes "${target_db}" "adminAffinityGraphLayouts"
  ensure_collection_indexes "${target_db}" "adminAffinityGraphNodes"
  ensure_collection_indexes "${target_db}" "adminAffinityGraphEdges"
  ensure_collection_indexes "${target_db}" "adminAffinityGraphForests"
}

ensure_collection_indexes_before_import() {
  local target_db="$1"
  local target_collection="$2"

  # Replace obsolete global/rating uniqueness before inserting scoped seed rows.
  case "${target_collection}" in
    notificationRuleConfigs|emailTemplates|notificationTemplates|emailCampaignRules|helpCenterRevisions|userRates)
      ensure_collection_indexes "${target_db}" "${target_collection}"
      ;;
  esac
}
