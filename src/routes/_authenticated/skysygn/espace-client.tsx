import { sy } from '@/skysygn/lib/db';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { FileSignature, Download, PenLine, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { listClientDocuments, downloadClientDocument } from '@/skysygn/lib/clients.functions';
import { supabase } from '@/integrations/supabase/client';
import { downloadPdf } from '@/skysygn/lib/download';
import { toast } from 'sonner';
const clientDocuments = queryOptions({ queryKey: ['skysygn-client-documents'], queryFn: () => listClientDocuments(), retry: false });
export const Route = createFileRoute('/_authenticated/skysygn/espace-client')({
  loader: ({ context }) => context.queryClient.ensureQueryData(clientDocuments),
  head: () => ({ meta: [
    { title: 'Mes documents clients — SkySygn' }, { name: 'description', content: 'Consultez les documents qui vous sont partagés et téléchargez vos PDF signés.' },
    { property: 'og:title', content: 'Mes documents clients — SkySygn' }, { property: 'og:description', content: 'Votre espace documentaire client privé.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' },
  ] }), component: ClientPortal,
  errorComponent: ({ error, reset }) => <main className="mx-auto max-w-3xl p-6"><h1 className="text-2xl font-semibold mb-4">Votre espace client</h1><p role="alert">{error instanceof Error ? error.message : 'Votre espace client n’a pas pu être chargé.'}</p><Button variant="outline" className="mt-4" onClick={reset}>Réessayer</Button><PortalLogout/></main>,
});
function PortalLogout() {
  const client = useQueryClient(); const navigate = useNavigate();
  return <Button variant="ghost" onClick={() => void (async () => { await client.cancelQueries(); client.clear(); const { error } = await supabase.auth.signOut(); if (error) { toast.error('Déconnexion impossible.'); return; } await navigate({ to: '/dashboard', replace: true }); })()}><LogOut/>Se déconnecter</Button>;
}
function ClientPortal() {
  const { data } = useSuspenseQuery(clientDocuments); const exportPdf = useServerFn(downloadClientDocument); const [busy, setBusy] = useState<string | null>(null);
  async function download(recipientId: string) { setBusy(recipientId); try { const pdf = await exportPdf({ data: { recipientId } }); downloadPdf(pdf.base64, pdf.title); } catch (error) { toast.error(error instanceof Error ? error.message : 'Téléchargement impossible.'); } finally { setBusy(null); } }
  return <main className="mx-auto max-w-5xl p-6">
    <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-6 mb-8"><div><div className="flex items-center gap-2"><FileSignature className="text-primary"/><strong>SkySygn</strong></div><h1 className="text-2xl font-semibold mt-4">Mes documents</h1></div><PortalLogout/></header>
    {!data.length && <p className="empty-state">Aucun document partagé pour le moment.</p>}
    <div className="grid gap-4">{data.map(doc => <article key={doc.recipientId} className="border rounded-md bg-card p-5 flex flex-wrap justify-between gap-4 items-center"><div className="min-w-0"><h2 className="font-semibold break-words">{doc.title}</h2><p className="text-sm text-muted-foreground mt-2">{doc.status === 'signed' ? 'Document signé' : doc.signedAt ? 'Votre signature est enregistrée · En attente des autres signataires' : 'En attente de votre signature'}</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" asChild><Link to="/skysygn/espace-client/signer/$recipientId" params={{ recipientId: doc.recipientId }}><PenLine/>{doc.signedAt ? 'Consulter' : 'Signer'}</Link></Button>{doc.status === 'signed' && <Button disabled={busy !== null} onClick={() => void download(doc.recipientId)}><Download/>{busy === doc.recipientId ? 'Préparation…' : 'PDF signé'}</Button>}</div></article>)}</div>
  </main>;
}
