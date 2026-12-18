import type { SfScenario, SfWebhook } from '../types';
export function canRunWebhook(hook: Pick<SfWebhook,'user_id'|'scenario_id'|'is_active'>, scenario: Pick<SfScenario,'user_id'|'id'|'is_active'|'trigger_type'>): boolean {
  return hook.is_active && scenario.is_active && hook.scenario_id === scenario.id && hook.user_id === scenario.user_id && scenario.trigger_type === 'webhook';
}
