import { useRef, useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Check, Trash2 } from 'lucide-react';
import { moduleById, modules } from '../lib/modules';
import { eventForModule } from '../lib/events';
import type { SfStep } from '../types';
import { ModuleIcon, type ModuleNode } from './FlowModuleNode';
import { upstreamVars, nodeOutputs } from '../lib/variables';

export function NodeConfigModal({ node, nodes, edges, step, webhookToken, onCopy, onClose, onSave, onDelete }: { node: ModuleNode; nodes: ModuleNode[]; edges: { source: string; target: string }[]; step?: SfStep; webhookToken?: string | null; onCopy?: () => void; onClose: () => void; onSave: (module: string, config: Record<string,string>) => void; onDelete: () => void }) {
  const [module, setModule] = useState(node.data.module);
  const [config, setConfig] = useState(node.data.config);
  const [focused, setFocused] = useState<string | null>(null);
  const def = moduleById(module);
  const groups = upstreamVars(node.id, nodes, edges);
  const active = useRef<{ key: string; el: HTMLInputElement | HTMLTextAreaElement } | null>(null);
  const track = (key: string) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { active.current = { key, el: e.currentTarget }; setFocused(key); };
  function insert(v: string) {
    const a = active.current;
    if (!a) return;
    const cur = config[a.key] ?? '';
    const start = a.el.selectionStart ?? cur.length, end = a.el.selectionEnd ?? cur.length;
    setConfig(c => ({ ...c, [a.key]: cur.slice(0, start) + v + cur.slice(end) }));
    requestAnimationFrame(() => { a.el.focus(); a.el.setSelectionRange(start + v.length, start + v.length); });
  }
  const outputs = nodeOutputs({ id: node.id, data: { module, config } });
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="skyflow-theme sf-config-dialog max-h-[90dvh] overflow-y-auto">
    <div className="flex items-center gap-3 pr-6"><ModuleIcon module={module} className="size-8 shrink-0 text-primary"/><div><DialogTitle>{def?.label ?? module}</DialogTitle><DialogDescription>{def?.appName ?? 'SKY FLOW'} · {def?.kind === 'trigger' ? 'Déclencheur' : def?.kind === 'logic' ? 'Logique' : 'Action'}</DialogDescription></div></div>
    <Tabs defaultValue="configuration"><TabsList><TabsTrigger value="configuration">Configuration</TabsTrigger><TabsTrigger value="test">Données du test</TabsTrigger></TabsList>
      <TabsContent value="configuration"><form className="space-y-4" onSubmit={e => { e.preventDefault(); onSave(module, config); }}>
        {def ? <p className="text-sm text-muted-foreground">{def.description}</p> : <p role="alert" className="text-sm text-destructive">Définition du module indisponible. Rechargez les actions du Laboratoire avant de le configurer.</p>}
        {module.startsWith('trigger.') && <label className="block space-y-2 text-sm"><span>Déclencheur</span><select className="w-full rounded-md border border-input bg-background p-2" value={module} onChange={e => { setModule(e.target.value); setConfig({}); }}>{modules.filter(m => m.kind === 'trigger').map(m => <option key={m.id} value={m.id}>{m.appName} — {m.label}</option>)}</select></label>}
        {eventForModule(module) && <div className="rounded-md border p-3 text-sm">Aucune URL à connecter. Ce scénario écoute les événements de votre compte uniquement. Activez-le et sauvegardez-le avant de créer un nouvel élément.</div>}
        {module === 'trigger.calendsky.appointment_created' && <p className="text-sm text-muted-foreground">Calendsky fournit le champ « client », pas une adresse e-mail dédiée. Utilisez une adresse réelle dans le destinataire Sendy, ou une donnée de contact récupérée par un autre module.</p>}
        {module === 'trigger.webhook' && <div className="space-y-2 rounded-md border p-3 text-sm"><p>Un service doit appeler cette adresse avec les données JSON. Ce déclencheur ne surveille pas Calendsky.</p>{webhookToken ? <code className="block break-all">/api/public/skyflow-webhook/{webhookToken}</code> : <p>Sauvegardez le scénario pour obtenir son adresse.</p>}<Button type="button" variant="outline" onClick={onCopy}>Copier l’URL du webhook</Button></div>}
        <div className={groups.length ? 'grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,240px)]' : ''}>
          <div className="min-w-0 space-y-4">{def?.fields.map(f => <label key={f.key} className="block space-y-2 text-sm"><span>{f.label}{f.required ? ' *' : ''}</span>{f.options ? <select required={f.required} className="w-full rounded-md border border-input bg-background p-2" value={config[f.key] ?? ''} onChange={e => setConfig(c => ({...c, [f.key]: e.target.value}))}><option value="">Choisir…</option>{f.options.map(o => <option key={o}>{o}</option>)}</select> : f.multiline ? <Textarea required={f.required} onFocus={track(f.key)} rows={4} maxLength={20000} placeholder={f.placeholder} value={config[f.key] ?? ''} onChange={e => setConfig(c => ({...c, [f.key]: e.target.value}))} /> : <Input required={f.required} onFocus={track(f.key)} maxLength={f.key === 'interval' ? 200 : 20000} placeholder={f.placeholder} value={config[f.key] ?? ''} onChange={e => setConfig(c => ({...c, [f.key]: e.target.value}))} />}</label>)}{def && !def.fields.length && <p className="text-sm text-muted-foreground">Ce module n’a pas de paramètres supplémentaires.</p>}</div>
          {groups.length > 0 && <aside className="min-w-0 space-y-3 rounded-md border bg-muted/30 p-3 text-xs" aria-label="Variables disponibles"><p className="font-medium">Variables disponibles</p><p>{focused ? `Insertion dans : ${def?.fields.find(f => f.key === focused)?.label ?? focused}` : 'Cliquez dans un champ, puis sur une variable pour l’insérer.'}</p>{groups.map(g => <div key={g.nodeId} className="space-y-2"><p className="font-medium">{g.label}</p><div className="flex flex-wrap gap-1">{g.vars.map(v => <button key={v} type="button" disabled={!focused} onMouseDown={e => e.preventDefault()} onClick={() => insert(v)} className="max-w-full break-all rounded-md border bg-background px-2 py-1 font-mono text-left hover:bg-accent disabled:opacity-50">{v}</button>)}</div></div>)}</aside>}
        </div>
        <section className="space-y-2 rounded-md border p-3"><h3 className="text-sm font-medium">Données produites en sortie</h3><div className="flex flex-wrap gap-2">{outputs.map(o => <code key={o} className="max-w-full break-all rounded bg-muted px-2 py-1 text-xs">{`{{${module.startsWith('trigger.') ? 'trigger' : node.id}.${o}}}`}</code>)}</div>{!outputs.length && <p className="text-xs text-muted-foreground">La structure des sorties n’est pas déclarée pour cette action. Consultez les données réelles après un test.</p>}</section>
        <div className="flex justify-between gap-3"><Button variant="destructive" type="button" onClick={onDelete}><Trash2 />Supprimer</Button><Button type="submit" disabled={!def}><Check />Valider</Button></div>
      </form></TabsContent>
      <TabsContent value="test" className="space-y-4">{step && step.module === module ? <><div className="flex gap-3 text-sm"><strong className={step.status === 'failed' ? 'text-destructive' : 'text-primary'}>{step.status === 'succeeded' ? 'Succès' : step.status === 'failed' ? 'Erreur' : 'Ignoré'}</strong><span>{step.ms} ms</span></div>{step.error && <p role="alert" className="text-sm text-destructive">{step.error}</p>}<h3 className="text-sm font-medium">Entrée (input)</h3><pre className="sf-json">{step.input === undefined ? 'Aucune entrée enregistrée.' : JSON.stringify(step.input, null, 2)}</pre><h3 className="text-sm font-medium">Sortie (output)</h3><pre className="sf-json">{step.output === undefined ? 'Aucune sortie enregistrée.' : JSON.stringify(step.output, null, 2)}</pre><p className="text-xs text-muted-foreground">Dernière exécution disponible. Les données peuvent précéder vos modifications actuelles.</p></> : <p className="py-6 text-sm text-muted-foreground">Aucune donnée d’exécution pour ce nœud. Sauvegardez puis lancez un test.</p>}</TabsContent>
    </Tabs>
  </DialogContent></Dialog>;
}
