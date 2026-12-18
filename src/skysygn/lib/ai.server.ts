import { streamResponse, type OpenAIAstraResponsesFields, type ResponsesInputItem } from '@lovable.dev/ai-gateway';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { resolveAppAiModel } from '@/lib/ai-models.server';
export async function resolveSygnAiModel(db: SupabaseClient<Database>, userId: string) {
  const model = await resolveAppAiModel(db, userId, 'skysygn');
  if (model === 'openai/gpt-6-astra' || model === 'openai/gpt-6-sol' || model === 'openai/gpt-6-luna') return model;
  throw new Error('Le modèle sélectionné ne permet pas cette génération.');
}

type SygnPayload = Omit<Pick<OpenAIAstraResponsesFields, 'input' | 'instructions' | 'text'>, 'input'> & {
  input?: string | Exclude<ResponsesInputItem, { type: 'configuration_update' }>[];
};

export function streamSygnResponse(model: Awaited<ReturnType<typeof resolveSygnAiModel>>, payload: SygnPayload) {
  if (model === 'openai/gpt-6-luna') return streamResponse({ ...payload, model: 'openai/gpt-5.6-luna', reasoning: { effort: 'low' } });
  if (model === 'openai/gpt-6-sol') return streamResponse({ ...payload, model: 'openai/gpt-5.6-sol', reasoning: { effort: 'low' } });
  return streamResponse({ ...payload, model: 'openai/gpt-6-astra', reasoning: { effort: 'low' } });
}
