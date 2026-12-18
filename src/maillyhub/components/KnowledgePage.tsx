import { useState } from 'react';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { BookOpen, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from '@/components/ui/alert-dialog';
import { createKnowledgeDocument, updateKnowledgeDocument, deleteKnowledgeDocument, searchKnowledgeBase } from '@/maillyhub/lib/knowledge.functions';
import { knowledgeQuery } from '@/maillyhub/lib/knowledge-query';
import { knowledgeInput } from '@/maillyhub/lib/knowledge-input';
import type { Database } from '@/maillyhub/types';
import type { Agent } from './AgentActions';

type Document = Database['public']['Tables']['knowledge_documents']['Row'];
function AgentSelect({ agents, value, onChange, all = false }: { agents: Agent[]; value: string; onChange: (value: string) => void; all?: boolean }) {
  return <Select value={value} onValueChange={onChange}><SelectTrigger className="w-full sm:w-64" aria-label="Agent rattaché"><SelectValue /></SelectTrigger><SelectContent>{all && <SelectItem value="all">Tous les agents</SelectItem>}<SelectItem value="global">Tous les agents (global)</SelectItem>{agents.map(agent => <SelectItem key={agent.id} value={agent.id}>{agent.name}</SelectItem>)}</SelectContent></Select>;
}

export function KnowledgePage({ agents }: { agents: Agent[] }) {
  const [page, setPage] = useState(0);
  const [category, setCategory] = useState('');
  const [categoryDraft, setCategoryDraft] = useState('');
  const [agent, setAgent] = useState('all');
  const [search, setSearch] = useState('');
  const [searchDraft, setSearchDraft] = useState('');
  const [editing, setEditing] = useState<Document | 'new' | null>(null);
  const [deleting, setDeleting] = useState<Document | null>(null);
  const [query, setQuery] = useState('');
  const [searchAgent, setSearchAgent] = useState('global');
  const client = useQueryClient();
  const { data } = useSuspenseQuery(knowledgeQuery(page, category, agent === 'all' ? '' : agent, search));
  const remove = useServerFn(deleteKnowledgeDocument);
  const lookup = useServerFn(searchKnowledgeBase);
  const invalidate = async () => { await Promise.all([client.invalidateQueries({ queryKey: ['maillyhub-knowledge'] }), client.invalidateQueries({ queryKey: ['maillyhub-dashboard'] }), client.invalidateQueries({ queryKey: ['maillyhub-workspace', 'activite'] })]); };
  const deletion = useMutation({ mutationFn: (id: string) => remove({ data: { id } }), onSuccess: async () => { setDeleting(null); await invalidate(); } });
  const retrieval = useMutation({ mutationFn: () => lookup({ data: { query, ...(searchAgent !== 'global' ? { agentId: searchAgent } : {}), ...(category ? { category } : {}) } }) });
  return <div className="space-y-8 text-foreground">
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Documents <span className="text-sm font-normal text-muted-foreground">({data.total})</span></h2><Button onClick={() => setEditing('new')}><Plus className="size-4" />Ajouter un document</Button></div>
      <form className="flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); setSearch(searchDraft); setCategory(categoryDraft.trim()); setPage(0); }}>
        <div className="min-w-0 flex-1 space-y-2"><Label htmlFor="document-filter">Titre</Label><Input id="document-filter" value={searchDraft} onChange={event => setSearchDraft(event.target.value)} maxLength={200} /></div>
        <div className="min-w-0 flex-1 space-y-2"><Label htmlFor="category-filter">Catégorie</Label><Input id="category-filter" value={categoryDraft} onChange={event => setCategoryDraft(event.target.value)} maxLength={100} /></div>
        <AgentSelect agents={agents} value={agent} all onChange={value => { setAgent(value); setPage(0); }} />
        <Button type="submit" variant="outline"><Search className="size-4" />Filtrer</Button>
      </form>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.documents.map(document => <article key={document.id} className="min-w-0 rounded-lg border bg-card p-4 text-card-foreground">
          <div className="flex items-start justify-between gap-2"><h3 className="break-words font-semibold">{document.title}</h3><BookOpen className="size-4 shrink-0 text-muted-foreground" /></div>
          <p className="mt-2 break-words text-xs text-muted-foreground">{document.category} · {document.agent_id ? agents.find(agent => agent.id === document.agent_id)?.name || 'Agent supprimé' : 'Global'} · {document.is_active ? 'Actif' : 'Inactif'}</p>
          <p className="my-3 line-clamp-4 whitespace-pre-wrap break-words text-sm">{document.content}</p>
          <div className="flex flex-wrap gap-2">{document.tags.map((tag, index) => <span key={`${tag}-${index}`} className="max-w-full break-words text-xs text-muted-foreground">#{tag}</span>)}</div>
          <div className="mt-4 flex justify-end gap-2"><Button size="icon" variant="ghost" aria-label={`Modifier ${document.title}`} title="Modifier" onClick={() => setEditing(document)}><Pencil className="size-4" /></Button><Button size="icon" variant="ghost" aria-label={`Supprimer ${document.title}`} title="Supprimer" onClick={() => { deletion.reset(); setDeleting(document); }}><Trash2 className="size-4" /></Button></div>
        </article>)}
      </div>
      {data.total === 0 && <p className="py-12 text-center text-muted-foreground">{category || search || agent !== 'all' ? 'Aucun document ne correspond aux filtres.' : 'Aucun document pour le moment.'}</p>}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t pt-4"><Button variant="outline" disabled={page === 0} onClick={() => setPage(value => value - 1)}>Précédent</Button><span className="text-sm">Page {page + 1}</span><Button variant="outline" disabled={(page + 1) * 50 >= data.total} onClick={() => setPage(value => value + 1)}>Suivant</Button></div>
    </section>
    <section className="space-y-4 border-t pt-6">
      <h2 className="text-lg font-semibold">Recherche dans les connaissances</h2>
      <form className="flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); retrieval.mutate(); }}>
        <div className="min-w-0 flex-1 space-y-2"><Label htmlFor="knowledge-search">Requête</Label><Input id="knowledge-search" required maxLength={500} value={query} onChange={event => { setQuery(event.target.value); retrieval.reset(); }} /></div>
        <AgentSelect agents={agents} value={searchAgent} onChange={value => { setSearchAgent(value); retrieval.reset(); }} />
        <Button type="submit" disabled={retrieval.isPending || !query.trim()}><Search className="size-4" />{retrieval.isPending ? 'Recherche…' : 'Rechercher'}</Button>
      </form>
      {retrieval.error && <p role="alert" className="text-destructive">{retrieval.error.message}</p>}
      {retrieval.isSuccess && retrieval.data.length === 0 && <p className="text-muted-foreground">Aucune connaissance active trouvée.</p>}
      <ul className="divide-y">{retrieval.data?.map(hit => <li key={hit.id} className="min-w-0 py-4"><h3 className="break-words font-semibold">{hit.title}</h3><p className="my-2 text-xs text-muted-foreground">{hit.category} · Pertinence : {hit.relevance_score.toFixed(2)}</p><p className="whitespace-pre-wrap break-words text-sm">{hit.content}</p></li>)}</ul>
    </section>
    {editing && <KnowledgeForm key={editing === 'new' ? 'new' : editing.id} document={editing === 'new' ? null : editing} agents={agents} onClose={() => setEditing(null)} onSaved={invalidate} />}
    <AlertDialog open={Boolean(deleting)} onOpenChange={open => { if (!open && !deletion.isPending) setDeleting(null); }}><AlertDialogContent><AlertDialogTitle>Supprimer ce document ?</AlertDialogTitle><AlertDialogDescription className="break-words">« {deleting?.title} » sera définitivement supprimé.</AlertDialogDescription>{deletion.error && <p role="alert" className="text-destructive">{deletion.error.message}</p>}<AlertDialogFooter><AlertDialogCancel disabled={deletion.isPending}>Annuler</AlertDialogCancel><Button variant="destructive" disabled={deletion.isPending} onClick={() => { if (deleting) deletion.mutate(deleting.id); }}>{deletion.isPending ? 'Suppression…' : 'Supprimer'}</Button></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div>;
}

function KnowledgeForm({ document, agents, onClose, onSaved }: { document: Document | null; agents: Agent[]; onClose: () => void; onSaved: () => Promise<void> }) {
  const [title, setTitle] = useState(document?.title ?? '');
  const [category, setCategory] = useState(document?.category ?? 'Général');
  const [tags, setTags] = useState(document?.tags.join(', ') ?? '');
  const [content, setContent] = useState(document?.content ?? '');
  const [agent, setAgent] = useState(document?.agent_id ?? 'global');
  const [active, setActive] = useState(document?.is_active ?? true);
  const create = useServerFn(createKnowledgeDocument);
  const update = useServerFn(updateKnowledgeDocument);
  const mutation = useMutation({ mutationFn: async () => {
    const parsed = knowledgeInput.safeParse({ title, category, tags: tags.split(',').map(tag => tag.trim()).filter(Boolean), content, agent_id: agent === 'global' ? null : agent, is_active: active });
    if (!parsed.success) throw new Error('Vérifiez le titre, la catégorie et le contenu ; 20 tags maximum.');
    return document ? update({ data: { ...parsed.data, id: document.id } }) : create({ data: parsed.data });
  }, onSuccess: async () => { await onSaved(); onClose(); } });
  return <Dialog open onOpenChange={open => { if (!open && !mutation.isPending) onClose(); }}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"><DialogTitle>{document ? 'Modifier le document' : 'Ajouter un document'}</DialogTitle><DialogDescription>Base de connaissances</DialogDescription>
    <form className="space-y-4" onSubmit={event => { event.preventDefault(); mutation.mutate(); }}>
      <div className="space-y-2"><Label htmlFor="knowledge-title">Titre</Label><Input id="knowledge-title" required maxLength={200} value={title} onChange={event => setTitle(event.target.value)} /></div>
      <div className="space-y-2"><Label htmlFor="knowledge-category">Catégorie</Label><Input id="knowledge-category" required maxLength={100} value={category} onChange={event => setCategory(event.target.value)} /></div>
      <div className="space-y-2"><Label htmlFor="knowledge-tags">Tags (séparés par des virgules)</Label><Input id="knowledge-tags" value={tags} onChange={event => setTags(event.target.value)} /></div>
      <div className="space-y-2"><Label htmlFor="knowledge-content">Contenu</Label><Textarea id="knowledge-content" className="min-h-48" required maxLength={50000} value={content} onChange={event => setContent(event.target.value)} /></div>
      <AgentSelect agents={agents} value={agent} onChange={setAgent} />
      <div className="flex items-center gap-3"><Switch id="knowledge-active" checked={active} onCheckedChange={setActive} /><Label htmlFor="knowledge-active">Document actif</Label></div>
      {mutation.error && <p role="alert" className="text-destructive">{mutation.error.message}</p>}
      <div className="flex justify-end gap-3"><Button type="button" variant="outline" disabled={mutation.isPending} onClick={onClose}>Annuler</Button><Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? 'Enregistrement…' : 'Enregistrer'}</Button></div>
    </form>
  </DialogContent></Dialog>;
}