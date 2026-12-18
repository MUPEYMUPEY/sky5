import { mlh } from './db';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { knowledgeId, knowledgeInput, knowledgeList, knowledgeSearch, knowledgeUpdate } from './knowledge-input';

export const listKnowledgeDocuments = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth]).inputValidator((input: unknown) => knowledgeList.parse(input))
  .handler(async ({ data, context }) => {
    const {userId}=context;const supabase=mlh(context.supabase);
    let query = supabase.from('mlh_knowledge_documents').select('*', { count: 'exact' }).eq('user_id', userId);
    if (data.category) query = query.eq('category', data.category);
    if (data.agent === 'global') query = query.is('agent_id', null);
    else if (data.agent) query = query.eq('agent_id', data.agent);
    if (data.search) query = query.ilike('title', `%${data.search.replace(/[%_\\]/g, '\\$&')}%`);
    const result = await query.order('updated_at', { ascending: false }).order('id').range(data.page * 50, data.page * 50 + 49);
    if (result.error) throw new Error('Impossible de charger les connaissances.');
    return { documents: result.data, total: result.count ?? 0 };
  });

export const createKnowledgeDocument = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth]).inputValidator((input: unknown) => knowledgeInput.parse(input))
  .handler(async ({ data, context }) => {
    const {userId}=context;const supabase=mlh(context.supabase);
    if (data.agent_id) {
      const agent = await supabase.from('mlh_agents').select('id').eq('id', data.agent_id).eq('user_id', userId).single();
      if (agent.error) throw new Error('Agent introuvable dans cet espace.');
    }
    const result = await supabase.from('mlh_knowledge_documents').insert({ ...data, user_id: userId }).select('id').single();
    if (result.error) throw new Error('Impossible de créer le document.');
    return result.data;
  });

export const updateKnowledgeDocument = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth]).inputValidator((input: unknown) => knowledgeUpdate.parse(input))
  .handler(async ({ data, context }) => {
    const {userId}=context;const supabase=mlh(context.supabase);
    const { id, ...document } = data;
    if (document.agent_id) {
      const agent = await supabase.from('mlh_agents').select('id').eq('id', document.agent_id).eq('user_id', userId).single();
      if (agent.error) throw new Error('Agent introuvable dans cet espace.');
    }
    const result = await supabase.from('mlh_knowledge_documents').update(document).eq('id', id).eq('user_id', userId).select('id').single();
    if (result.error) throw new Error('Impossible de modifier le document.');
    return result.data;
  });

export const deleteKnowledgeDocument = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth]).inputValidator((input: unknown) => knowledgeId.parse(input))
  .handler(async ({ data, context }) => {
    const {userId}=context;const supabase=mlh(context.supabase);
    const result = await supabase.from('mlh_knowledge_documents').delete().eq('id', data.id).eq('user_id', userId).select('id').single();
    if (result.error) throw new Error('Impossible de supprimer le document.');
    return result.data;
  });

export const searchKnowledgeBase = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth]).inputValidator((input: unknown) => knowledgeSearch.parse(input))
  .handler(async ({ data, context }) => {
    const {userId}=context;const supabase=mlh(context.supabase);
    if (data.agentId) {
      const agent = await supabase.from('mlh_agents').select('id').eq('id', data.agentId).eq('user_id', userId).single();
      if (agent.error) throw new Error('Agent introuvable dans cet espace.');
    }
    const result = await supabase.rpc('mlh_search_knowledge', { p_query: data.query, p_limit: 10, ...(data.agentId ? { p_agent_id: data.agentId } : {}), ...(data.category ? { p_category: data.category } : {}) });
    if (result.error) throw new Error('La recherche est indisponible.');
    return result.data;
  });