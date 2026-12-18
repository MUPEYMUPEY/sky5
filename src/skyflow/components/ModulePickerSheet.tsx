import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { modules, type ModuleDef } from '../lib/modules';
import { useLabModules } from '../lib/lab-modules';
import { ModuleIcon } from './FlowModuleNode';
export function ModulePickerSheet({ onPick, onClose, hasTrigger }: { onPick: (module: ModuleDef) => void; onClose: () => void; hasTrigger: boolean }) {
  const [q, setQ] = useState('');
  const lab = useLabModules();
  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const match = (m: ModuleDef) => !needle || `${m.label} ${m.appName} ${m.description}`.toLowerCase().includes(needle);
    const apps = [...modules.filter(m => m.kind === 'action' && m.app !== 'http'), ...(lab.data ?? [])].filter(match);
    const byApp = new Map<string, ModuleDef[]>();
    for (const m of apps) byApp.set(m.appName, [...(byApp.get(m.appName) ?? []), m]);
    const appGroups = [...byApp.entries()].sort(([a], [b]) => a.localeCompare(b, 'fr')).map(([name, items]) => ({ name, items: items.sort((a, b) => a.label.localeCompare(b.label, 'fr')) }));
    return [{ name: 'Déclencheurs', items: modules.filter(m => m.kind === 'trigger').filter(match) }, ...appGroups, { name: 'Réseau et logique', items: modules.filter(m => m.kind === 'logic' || m.app === 'http').filter(match) }].filter(g => g.items.length);
  }, [q, lab.data]);
  return <aside className="sf-palette" aria-label="Modules disponibles"><div className="flex items-center justify-between"><h2 className="font-semibold">Modules</h2><Button variant="ghost" size="icon" aria-label="Fermer la palette" onClick={onClose}><X /></Button></div>
    <Input type="search" placeholder="Rechercher une app ou une action…" value={q} onChange={e => setQ(e.target.value)} aria-label="Rechercher un module" />
    {lab.isLoading && <p className="text-xs text-muted-foreground">Chargement des actions du Lab…</p>}
    {lab.isError && <p className="text-xs text-destructive">Les actions du Lab n'ont pas pu être chargées.</p>}
    {groups.map(group => <section key={group.name}><h3>{group.name}</h3>{group.items.map(m => <Button key={m.id} variant="ghost" className="sf-module-choice" data-app={m.app} title={m.description} disabled={hasTrigger && m.kind === 'trigger'} draggable={!(hasTrigger && m.kind === 'trigger')} onDragStart={e => { e.dataTransfer.setData('application/skyflow-module', m.id); e.dataTransfer.effectAllowed = 'copy'; }} onClick={() => onPick(m)}><ModuleIcon module={m.id} /><span>{m.label}<small>{m.appName}</small></span></Button>)}</section>)}</aside>;
}
