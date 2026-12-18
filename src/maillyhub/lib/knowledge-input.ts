import { z } from 'zod';

export const knowledgeInput = z.object({
  title: z.string().trim().min(1).max(200),
  category: z.string().trim().min(1).max(100),
  tags: z.array(z.string().trim().min(1).max(50)).max(20),
  content: z.string().trim().min(1).max(50000),
  agent_id: z.uuid().nullable(),
  is_active: z.boolean(),
}).strict();
export const knowledgeId = z.object({ id: z.uuid() }).strict();
export const knowledgeUpdate = knowledgeInput.extend({ id: z.uuid() });
export const knowledgeList = z.object({
  page: z.number().int().min(0).max(10000).default(0),
  category: z.string().trim().max(100).default(''),
  agent: z.union([z.literal(''), z.literal('global'), z.uuid()]).default(''),
  search: z.string().trim().max(200).default(''),
}).strict();
export const knowledgeSearch = z.object({
  query: z.string().trim().min(1).max(500),
  agentId: z.uuid().optional(),
  category: z.string().trim().min(1).max(100).optional(),
}).strict();
export function knowledgeToolEnabled(tools: string[]) {
  return tools.includes('search_knowledge_base');
}
export function visibleKnowledge<T extends { user_id: string; agent_id: string | null; is_active: boolean }>(rows: T[], userId: string, agentId?: string) {
  return rows.filter(row => row.user_id === userId && row.is_active && (row.agent_id === null || row.agent_id === agentId));
}