import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Tags, X, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { createLabTag, listLabTags, setLabTag } from "@/lib/lab.functions";
import type { EntityRef } from "@/lib/lab-entities";
import { labError, useLabAccount } from "./entity-ui";
import "./lab-tags.css";

export function TagBadgePicker({ ref: entityRef }: { ref: EntityRef }) {
  const userId = useLabAccount();
  const fetchTags = useServerFn(listLabTags);
  const create = useServerFn(createLabTag);
  const attach = useServerFn(setLabTag);
  const client = useQueryClient();
  const key = ["lab-tags", userId, entityRef.app, entityRef.id];
  const tags = useQuery({ queryKey: key, queryFn: () => fetchTags({ data: entityRef }), enabled: Boolean(userId), retry: false });
  const [name, setName] = useState("");
  const [color, setColor] = useState("#16a34a");
  const [busy, setBusy] = useState(false);
  async function toggle(tagId: string, attached: boolean) {
    if (busy) return;
    setBusy(true);
    try { await attach({ data: { ref: entityRef, tagId, attached } }); await client.invalidateQueries({ queryKey: key }); }
    catch (error) { toast.error(labError(error)); } finally { setBusy(false); }
  }
  async function add() {
    if (busy || !name.trim()) return;
    setBusy(true);
    try { const tag = await create({ data: { name: name.trim(), color } }); await attach({ data: { ref: entityRef, tagId: tag.id, attached: true } }); setName(""); await client.invalidateQueries({ queryKey: ["lab-tags", userId] }); toast.success("Tag créé et associé."); }
    catch (error) { await client.invalidateQueries({ queryKey: ["lab-tags", userId] }); toast.error(labError(error)); } finally { setBusy(false); }
  }
  return <div className="flex min-w-0 flex-wrap items-center gap-2">
    {tags.data?.tags.filter(tag => tags.data?.selected.includes(tag.id)).map(tag => <Badge key={tag.id} variant="outline" className="max-w-full gap-1"><svg className="size-2 shrink-0" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill={/^#[0-9a-f]{6}$/i.test(tag.color) ? tag.color : "currentColor"} /></svg><span className="min-w-0 break-words [overflow-wrap:anywhere]">{tag.name}</span><Button variant="ghost" size="icon" className="size-5 shrink-0" disabled={busy} title="Détacher le tag" aria-label={`Détacher ${tag.name}`} onClick={() => void toggle(tag.id, false)}><X className="size-3" /></Button></Badge>)}
    <Popover><PopoverTrigger asChild><Button size="sm" variant="outline" disabled={!userId}><Tags />Tags</Button></PopoverTrigger><PopoverContent align="start" className="w-72 max-w-[calc(100vw-2rem)] space-y-3"><h3 className="text-sm font-semibold">Tags partagés</h3>
      {tags.isFetching && <LoaderCircle aria-label="Chargement des tags" className="size-4 animate-spin" />}
      {tags.isError && <><p className="text-xs text-destructive">{labError(tags.error)}</p><Button variant="outline" size="sm" onClick={() => void tags.refetch()}>Réessayer</Button></>}
      <div className="max-h-48 space-y-2 overflow-y-auto">{tags.data?.tags.map(tag => <label key={tag.id} className="flex cursor-pointer items-center gap-2 text-sm"><Checkbox disabled={busy} checked={tags.data?.selected.includes(tag.id) ?? false} onCheckedChange={checked => void toggle(tag.id, checked === true)} /><svg className="size-2 shrink-0" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill={/^#[0-9a-f]{6}$/i.test(tag.color) ? tag.color : "currentColor"} /></svg><span className="min-w-0 break-words">{tag.name}</span></label>)}{!tags.isPending && !tags.isError && !tags.data?.tags.length && <p className="text-xs text-muted-foreground">Aucun tag.</p>}</div>
      <form className="space-y-2 border-t pt-3" onSubmit={event => { event.preventDefault(); void add(); }}><Input aria-label="Nom du nouveau tag" placeholder="Nouveau tag" maxLength={60} value={name} onChange={event => setName(event.target.value)} disabled={busy} /><div className="flex items-center justify-between gap-2"><label className="flex items-center gap-2 text-xs">Couleur<input className="lab-tag-color" type="color" aria-label="Couleur du nouveau tag" value={color} onChange={event => setColor(event.target.value)} disabled={busy} /></label><Button type="submit" size="sm" disabled={busy || !name.trim()}>{busy ? <LoaderCircle className="animate-spin" /> : <Plus />}Créer</Button></div></form>
    </PopoverContent></Popover>
  </div>;
}
