import { supabaseAdmin } from '@/integrations/supabase/client.server';
import { knowledgeSearch, visibleKnowledge } from './knowledge-input';

// Only called by the verified inbound processor; never exposed as a public RPC.
export async function searchAgentKnowledge(userId: string, agentId: string, query: unknown) {
  const parsed = knowledgeSearch.safeParse({ query, agentId });
  if (!parsed.success) throw new Error('Recherche invalide.');
  const agent = await supabaseAdmin.from('mlh_agents').select('id').eq('id', agentId).eq('user_id', userId).single();
  if (agent.error) throw new Error('Agent introuvable.');
  const result = await supabaseAdmin.rpc('mlh_search_knowledge', { p_query: parsed.data.query, p_agent_id: agentId, p_limit: 5 });
  if (result.error) throw new Error('Recherche indisponible.');
  if (!result.data.length) return [];
  // Revalidate scope and active state through an explicit owner-scoped read even with the admin client.
  const documents = await supabaseAdmin.from('mlh_knowledge_documents').select('*').eq('user_id', userId).in('id', result.data.map(row => row.id)).limit(5);
  if (documents.error) throw new Error('Recherche indisponible.');
  const visible = new Map(visibleKnowledge(documents.data, userId, agentId).map(row => [row.id, row]));
  return result.data.flatMap(hit => {
    const row = visible.get(hit.id);
    return row ? [{ id: row.id, title: row.title, category: row.category, content: row.content.slice(0, 6000), relevance_score: hit.relevance_score }] : [];
  });
}