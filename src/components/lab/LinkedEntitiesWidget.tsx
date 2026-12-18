import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link2, Unlink, LoaderCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CommandDialog, CommandInput } from "@/components/ui/command";
import { getLinkedEntities, linkEntities, unlinkEntities } from "@/lib/lab.functions";
import type { EntityRef, LabEntity } from "@/lib/lab-entities";
import { EntitySearchResults } from "./EntitySearch";
import { appName, labError, useLabAccount } from "./entity-ui";

export function LinkedEntitiesWidget({ ref: entityRef, title = "Entités liées", context }: { ref: EntityRef; title?: string; context?: string }) {
  const userId = useLabAccount();
  const fetchLinks = useServerFn(getLinkedEntities);
  const link = useServerFn(linkEntities);
  const unlink = useServerFn(unlinkEntities);
  const client = useQueryClient();
  const key = ["lab-links", userId, entityRef.app, entityRef.id];
  const links = useQuery({ queryKey: key, queryFn: () => fetchLinks({ data: entityRef }), enabled: Boolean(userId), retry: false });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  async function add(target: LabEntity) {
    if (busy) return;
    setBusy(true);
    try { await link({ data: { sourceApp: entityRef.app, sourceId: entityRef.id, targetApp: target.app, targetId: target.id, relationType: "related" } }); await client.invalidateQueries({ queryKey: key }); setOpen(false); setQuery(""); toast.success("Entité liée."); }
    catch (error) { toast.error(labError(error)); } finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (busy) return;
    setBusy(true);
    try { await unlink({ data: { id } }); await client.invalidateQueries({ queryKey: key }); toast.success("Lien supprimé."); }
    catch (error) { toast.error(labError(error)); } finally { setBusy(false); }
  }
  return <section className="min-w-0 space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold">{title}</h3><Button size="sm" variant="outline" disabled={!userId || busy} onClick={() => setOpen(true)}><Link2 />Lier une entité</Button></div>
    {context && <p className="text-xs text-muted-foreground">{context}</p>}
    {links.isFetching && <LoaderCircle aria-label="Chargement des liens" className="size-4 animate-spin" />}
    {links.isError ? <div className="text-xs text-destructive">{labError(links.error)}<Button size="sm" variant="ghost" onClick={() => void links.refetch()}><RefreshCw />Réessayer</Button></div> : !links.isPending && !links.data?.length ? <p className="text-xs text-muted-foreground">Aucune entité liée.</p> : null}
    <ul className="space-y-2">{links.data?.map(item => <li key={item.linkId} className="flex min-w-0 items-center gap-2"><div className="min-w-0 flex-1">{item.entity ? <a href={item.entity.url} className="flex min-w-0 flex-wrap items-center gap-2 text-sm hover:underline"><Badge variant="secondary">{appName(item.entity.app)}</Badge><span className="break-words [overflow-wrap:anywhere]">{item.entity.title}</span></a> : <span className="text-xs text-muted-foreground">Entité supprimée ou inaccessible</span>}</div><Button variant="ghost" size="icon" disabled={busy} aria-label={`Supprimer le lien ${item.entity?.title ?? "inaccessible"}`} title="Supprimer le lien" onClick={() => void remove(item.linkId)}><Unlink className="size-4" /></Button></li>)}</ul>
    <CommandDialog open={open} onOpenChange={value => { if (!busy) { setOpen(value); if (!value) setQuery(""); } }} shouldFilter={false} title="Lier une entité" description="Choisir une entité du Lab"><CommandInput aria-label="Rechercher une entité à lier" placeholder="Rechercher une entité…" value={query} onValueChange={setQuery} maxLength={120} /><EntitySearchResults query={query} enabled={open} exclude={entityRef} disabled={busy} onSelect={target => void add(target)} /></CommandDialog>
  </section>;
}
