/** Bloc 7: locally confirmed persistence producers; deployed SQL verification remains separate. */
const t = (event: string, appName: string, canonicalType: 1 | 2 | 3 | 4, label: string, outputs: string[]) => ({
  event, module: `trigger.${event.replace(':', '.')}`, app: event.split(':')[0]!, appName,
  canonicalType, label, description: 'Après confirmation de l’enregistrement en base.', outputs: ['body.id', ...outputs, 'now'],
});
export const bloc7Events = [
  t('smartteams:mission_created', 'Smart Teams', 1, 'Mission créée', ['body.team_id', 'body.objective', 'body.status']),
  t('smartteams:task_completed', 'Smart Teams', 2, 'Tâche terminée', ['body.mission_id', 'body.title', 'body.status', 'body.result']),
  t('smartteams:team_updated', 'Smart Teams', 3, 'Équipe modifiée', ['body.name', 'body.mission', 'body.department']),
  t('mymackenzy:automation_created', 'MyMackenzy', 1, 'Automatisation créée', ['body.name', 'body.description', 'body.status']),
  t('mymackenzy:execution_completed', 'MyMackenzy', 2, 'Exécution réussie', ['body.automation_id', 'body.status', 'body.finished_at']),
  t('mymackenzy:automation_updated', 'MyMackenzy', 3, 'Automatisation modifiée', ['body.name', 'body.description', 'body.timezone', 'body.model']),
  t('tep:team_created', 'TEP', 1, 'Équipe créée', ['body.name', 'body.department', 'body.project_id']),
  t('tep:task_completed', 'TEP', 2, 'Tâche terminée', ['body.mission_id', 'body.title', 'body.status', 'body.result']),
  t('tep:team_updated', 'TEP', 3, 'Équipe modifiée', ['body.name', 'body.mission', 'body.department']),
  t('feeloo:candidate_created', 'Feeloo', 1, 'Candidat créé', ['body.full_name', 'body.status', 'body.source']),
  t('feeloo:candidate_completed', 'Feeloo', 2, 'Parcours candidat terminé', ['body.full_name', 'body.status']),
  t('feeloo:pipeline_updated', 'Feeloo', 3, 'Pipeline modifié', ['body.candidate_id', 'body.job_id', 'body.stage', 'body.stage_updated_at']),
  t('feeloo:high_score_alert_created', 'Feeloo', 4, 'Alerte de correspondance persistée', ['body.kind', 'body.title', 'body.body', 'body.metadata']),
  t('nexusjob:search_created', 'NexusJob', 1, 'Recherche créée', ['body.query', 'body.status']),
  t('nexusjob:search_completed', 'NexusJob', 2, 'Recherche terminée', ['body.status', 'body.results_count', 'body.finished_at']),
  t('nexusjob:offer_updated', 'NexusJob', 3, 'Offre modifiée', ['body.title', 'body.favorite', 'body.status']),
  t('businessplan:plan_created', 'BusinessPlan', 1, 'Plan créé', ['body.title', 'body.status']),
  t('businessplan:plan_ready', 'BusinessPlan', 2, 'Plan prêt', ['body.title', 'body.status', 'body.quality']),
  t('businessplan:plan_refined', 'BusinessPlan', 3, 'Plan révisé', ['body.title', 'body.content', 'body.quality']),
  t('skychuck:app_created', 'SKY Chuck', 1, 'Application connectée', ['body.app_name', 'body.status']),
  t('skychuck:app_updated', 'SKY Chuck', 3, 'Application modifiée', ['body.app_name', 'body.description', 'body.base_url', 'body.auth_scheme', 'body.openapi_url']),
  t('skyflow:scenario_created', 'SKY FLOW', 1, 'Scénario créé', ['body.name', 'body.description', 'body.trigger_type']),
  t('skyflow:run_completed', 'SKY FLOW', 2, 'Exécution réussie hors bus', ['body.scenario_id', 'body.status', 'body.trigger_type', 'body.finished_at']),
  t('skyflow:scenario_updated', 'SKY FLOW', 3, 'Scénario enregistré', ['body.name', 'body.nodes', 'body.edges', 'body.trigger_type']),
];
export const BLOC7_BROWSER_EVENTS = ['smartteams:team_updated', 'tep:team_created', 'tep:team_updated', 'nexusjob:offer_updated', 'businessplan:plan_created'] as const;
type Source = { table: string; ownerColumn?: string; ownerThrough?: { table: string; foreignKey: string; ownerColumn: string } };
export const BLOC7_SOURCES: Record<string, Source> = Object.fromEntries(bloc7Events.map(e => {
  const tables: Record<string, string> = {
    'smartteams:mission_created': 'st_missions', 'smartteams:task_completed': 'st_tasks', 'smartteams:team_updated': 'st_teams',
    'mymackenzy:automation_created': 'mm_automations', 'mymackenzy:execution_completed': 'mm_executions', 'mymackenzy:automation_updated': 'mm_automations',
    'tep:team_created': 'tep_teams', 'tep:task_completed': 'tep_tasks', 'tep:team_updated': 'tep_teams',
    'feeloo:candidate_created': 'fl_candidates', 'feeloo:candidate_completed': 'fl_candidates', 'feeloo:pipeline_updated': 'fl_candidate_job_matches', 'feeloo:high_score_alert_created': 'fl_notifications',
    'nexusjob:search_created': 'nxj_searches', 'nexusjob:search_completed': 'nxj_searches', 'nexusjob:offer_updated': 'nxj_offers',
    'businessplan:plan_created': 'bp_plans', 'businessplan:plan_ready': 'bp_plans', 'businessplan:plan_refined': 'bp_plans',
    'skychuck:app_created': 'chk_connected_apps', 'skychuck:app_updated': 'chk_connected_apps',
    'skyflow:scenario_created': 'sf_scenarios', 'skyflow:run_completed': 'sf_runs', 'skyflow:scenario_updated': 'sf_scenarios',
  };
  return [e.event, e.event === 'mymackenzy:execution_completed'
    ? { table: tables[e.event]!, ownerThrough: { table: 'mm_automations', foreignKey: 'automation_id', ownerColumn: 'user_id' } }
    : { table: tables[e.event]!, ownerColumn: 'user_id' }];
}));
