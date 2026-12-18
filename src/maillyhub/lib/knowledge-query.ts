import { queryOptions } from '@tanstack/react-query';
import { listKnowledgeDocuments } from './knowledge.functions';
export const knowledgeQuery = (page = 0, category = '', agent = '', search = '') => queryOptions({
  queryKey: ['maillyhub-knowledge', page, category, agent, search],
  queryFn: () => listKnowledgeDocuments({ data: { page, category, agent, search } }),
});