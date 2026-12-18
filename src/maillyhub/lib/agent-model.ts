import type { ResponsesModels } from '@lovable.dev/ai-gateway';
export const DEFAULT_AGENT_MODEL = 'openai/gpt-6-astra' as const;
const SUPPORTED = ['openai/gpt-6-astra', 'openai/gpt-5', 'openai/gpt-5-mini', 'openai/gpt-5.4', 'openai/gpt-5.4-mini'] as const;
export type AgentModel = Extract<(typeof SUPPORTED)[number], ResponsesModels>;
/** Tool calls use the Responses API (OpenAI models only). Maps the model chosen on an agent to a Gateway text model; unknown values fall back to the default. */
export function resolveAgentModel(model: string | null | undefined): AgentModel {
  const m = (model ?? '').trim().toLowerCase();
  if (m === 'openai/gpt-5' || m === 'openai/gpt-5-mini') throw new Error(`Le modèle ${m} n’est plus disponible via Lovable AI. Choisissez un modèle disponible dans les paramètres de cet agent.`);
  if (m === 'openai/gpt-6-astra' || m === 'openai/gpt-5.4' || m === 'openai/gpt-5.4-mini') return m;
  return DEFAULT_AGENT_MODEL;
}
