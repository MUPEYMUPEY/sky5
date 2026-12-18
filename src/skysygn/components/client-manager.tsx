import { sy } from '@/skysygn/lib/db';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Plus, Trash2, LoaderCircle, Copy } from 'lucide-react';
import { Button } from './ui/button';
import { useAccount } from './account';
import { listClients, addClient, removeClient } from '@/skysygn/lib/clients.functions';
import { toast } from 'sonner';

export function ClientManager() {
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const list = useServerFn(listClients); const add = useServerFn(addClient); const remove = useServerFn(removeClient);
  const q = useQuery({ queryKey: ['skysygn-clients', user?.id], queryFn: () => list(), enabled: Boolean(user) });
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [busy, setBusy] = useState(false);
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try { await add({ data: { name, email: email.trim() } }); setName(''); setEmail(''); await queryClient.invalidateQueries({ queryKey: ['skysygn-clients'] }); toast.success('Client autorisé.'); }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Ajout impossible.'); }
    finally { setBusy(false); }
  }
  async function revoke(id: string) {
    if (!window.confirm('Retirer l’accès à l’espace client pour cette adresse ? Les documents et les liens de signature existants sont conservés.')) return;
    setBusy(true);
    try { await remove({ data: { id } }); await queryClient.invalidateQueries({ queryKey: ['skysygn-clients'] }); toast.success('Autorisation retirée.'); }
    catch (error) { toast.error(error instanceof Error ? error.message : 'Suppression impossible.'); }
    finally { setBusy(false); }
  }
  return <section>
    <form onSubmit={save} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] mb-6 items-end">
      <label className="grid gap-2">Nom<input className="signing-input" value={name} onChange={e => setName(e.target.value)} required minLength={2} maxLength={100}/></label>
      <label className="grid gap-2">Email autorisé<input className="signing-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={255}/></label>
      <Button disabled={busy} type="submit">{busy ? <LoaderCircle className="animate-spin"/> : <Plus/>}Autoriser le client</Button>
    </form>
    {q.isPending && <p role="status">Chargement des clients…</p>}
    {q.error && <p role="alert" className="error-text">{q.error.message}<Button variant="link" onClick={() => void q.refetch()}>Réessayer</Button></p>}
    <div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Client</th><th>Email autorisé</th><th/></tr></thead><tbody>{q.data?.map(c => <tr key={c.id}><td>{c.name}</td><td className="break-all">{c.email}</td><td><Button variant="ghost" size="icon" disabled={busy} aria-label={`Retirer l’accès de ${c.name}`} title="Retirer l’autorisation" onClick={() => void revoke(c.id)}><Trash2/></Button></td></tr>)}</tbody></table></div>
    {q.data?.length === 0 && <p className="empty-state">Aucun client autorisé.</p>}
  </section>;
}
