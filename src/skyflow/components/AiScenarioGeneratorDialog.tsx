import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { LoaderCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { generateScenario } from '@/skyflow/lib/scenario-generator.functions';

export type GeneratedScenario = Awaited<ReturnType<typeof generateScenario>>;
const SUGGESTIONS = [
  { label: 'Sync Webhook ➔ BizContacts ➔ Tâche SkyTask', prompt: "Quand un prospect remplit un formulaire reçu par webhook (nom, email, téléphone, société), crée un contact dans BizContacts puis une tâche de rappel dans SkyTask. Sans IA." },
  { label: 'Relance hebdomadaire FacturOdoo ➔ Notification HTTP', prompt: "Chaque semaine, récupère les factures FacturOdoo impayées et envoie une notification HTTP POST à https://exemple.com/notifications. Sans IA." },
  { label: 'Email entrant ➔ Extraction RDV IA ➔ Création RDV Calendsky', prompt: "Quand un email arrive par webhook (champ text), extrais avec l'IA le titre, la date de début et le client du rendez-vous, puis crée le rendez-vous dans Calendsky." },
  { label: 'Ticket entrant ➔ Classification d’urgence IA ➔ Ticket Maillyticket', prompt: "Quand un ticket arrive par webhook, classe son urgence avec l'IA (urgent, normal, faible) puis crée un ticket dans Maillyticket avec cette priorité." },
];

export function AiScenarioGeneratorDialog({ open, onOpenChange, canReplace, currentNodesCount, onGenerated }: { open: boolean; onOpenChange: (o: boolean) => void; canReplace: boolean; currentNodesCount?: number; onGenerated: (g: GeneratedScenario, mode: 'new' | 'replace') => void }) {
  const generate = useServerFn(generateScenario);
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<'new' | 'replace'>('new');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(''); setSummary('');
    const m = canReplace ? mode : 'new';
    try {
      const g = await generate({ data: { prompt, mode: m, ...(currentNodesCount !== undefined ? { currentNodesCount } : {}) } });
      setSummary(g.explanation + (g.dropped.length ? ` (Modules inconnus ignorés : ${g.dropped.join(', ')}.)` : ''));
      onGenerated(g, m);
    } catch (err) { setError(err instanceof Error ? err.message : 'Génération impossible.'); }
    finally { setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={o => { if (!busy) onOpenChange(o); }}>
    <DialogContent className="skyflow-theme w-[calc(100%-24px)] sm:max-w-xl">
      <DialogTitle className="flex items-center gap-2"><Sparkles className="size-5 text-primary" />Générer avec l’IA</DialogTitle>
      <DialogDescription>Décrivez ce que vous voulez automatiser, SKY FLOW construit le scénario.</DialogDescription>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex flex-wrap gap-2">{SUGGESTIONS.map(s => <Button key={s.label} type="button" variant="outline" size="sm" className="h-auto whitespace-normal text-left text-xs" disabled={busy} onClick={() => setPrompt(s.prompt)}>{s.label}</Button>)}</div>
        <Textarea aria-label="Consigne" rows={5} maxLength={4000} required placeholder="Ex. : Quand un prospect remplit un formulaire, crée un contact dans BizContacts et une tâche de rappel dans SkyTask." value={prompt} onChange={e => setPrompt(e.target.value)} disabled={busy} />
        {canReplace && <fieldset className="flex flex-wrap gap-4 text-sm"><label className="flex items-center gap-2"><input type="radio" name="sf-ai-mode" checked={mode === 'new'} onChange={() => setMode('new')} />Créer un nouveau scénario</label><label className="flex items-center gap-2"><input type="radio" name="sf-ai-mode" checked={mode === 'replace'} onChange={() => setMode('replace')} />Remplacer le contenu du scénario ouvert</label></fieldset>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {summary && <p role="status" className="rounded-md border p-3 text-sm text-muted-foreground">{summary}</p>}
        <Button type="submit" disabled={busy || prompt.trim().length < 5}>{busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}{busy ? 'Génération en cours…' : 'Générer le scénario'}</Button>
      </form>
    </DialogContent>
  </Dialog>;
}
