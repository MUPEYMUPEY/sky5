import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useRouter } from "@tanstack/react-router";
import { Send, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Command, CommandInput } from "@/components/ui/command";
import { dispatchLabEntity, getDispatchPipelines } from "@/lib/lab.functions";
import { dispatchDestinations, dispatchSchema, type EntityRef, type DispatchInput } from "@/lib/lab-entities";
import { EntitySearchResults } from "./EntitySearch";
import { AppIcon, appName, labError, useLabAccount } from "./entity-ui";

export function SendToMenu({ sourceRef }: { sourceRef: EntityRef & { title?: string } }) {
  const userId = useLabAccount();
  const router = useRouter();
  const dispatch = useServerFn(dispatchLabEntity);
  const fetchPipelines = useServerFn(getDispatchPipelines);
  const [destination, setDestination] = useState<DispatchInput["destination"] | null>(null);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const destinations = dispatchDestinations(sourceRef.app);
  const pipelines = useQuery({ queryKey: ["lab-pipelines", userId], queryFn: () => fetchPipelines(), enabled: Boolean(userId && destination === "maillyticket"), retry: false });
  async function send(target: DispatchInput["destination"], selection?: { targetId?: string; pipelineId?: string }) {
    if (busy) return;
    setBusy(true);
    const notification = toast.loading(`Envoi vers ${appName(target)}…`);
    try {
      const result = await dispatch({ data: { source: { app: sourceRef.app, id: sourceRef.id }, destination: target, ...selection } });
      setDestination(null); setQuery("");
      toast.success(`Envoyé vers ${appName(target)} : ${result.entity.title}`, { id: notification, action: { label: "Ouvrir", onClick: () => { void router.navigate({ href: result.entity.url }); } } });
    } catch (error) { toast.error(labError(error), { id: notification }); } finally { setBusy(false); }
  }
  function choose(value: string) {
    const parsed = dispatchSchema.shape.destination.safeParse(value);
    if (!parsed.success) return;
    if (["bizcontacts", "facturodoo", "duplyless", "maillyticket"].includes(parsed.data)) { setQuery(""); setDestination(parsed.data); }
    else void send(parsed.data);
  }
  return <>
    <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm" disabled={!userId || busy || !destinations.length}>{busy ? <LoaderCircle className="animate-spin" /> : <Send />}Envoyer vers…</Button></DropdownMenuTrigger><DropdownMenuContent align="end">{destinations.map(target => <DropdownMenuItem key={target} onSelect={() => choose(target)}><AppIcon app={target} />{appName(target)}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
    <Dialog open={destination !== null} onOpenChange={open => { if (!open && !busy) { setDestination(null); setQuery(""); } }}><DialogContent><DialogHeader><DialogTitle>Envoyer vers {destination ? appName(destination) : "…"}</DialogTitle><DialogDescription>{destination === "maillyticket" ? "Choisir le pipeline du nouveau ticket." : "Associer à un élément existant."}</DialogDescription></DialogHeader>
      {destination === "maillyticket" ? <div className="max-h-72 space-y-2 overflow-y-auto">{pipelines.isFetching && <p role="status">Chargement des pipelines…</p>}{pipelines.isError && <><p className="text-sm text-destructive">{labError(pipelines.error)}</p><Button variant="outline" onClick={() => void pipelines.refetch()}>Réessayer</Button></>}{!pipelines.isPending && !pipelines.isError && !pipelines.data?.length && <p className="text-sm text-muted-foreground">Aucun pipeline disponible.</p>}{pipelines.data?.map(pipeline => <Button key={pipeline.id} variant="outline" className="h-auto w-full justify-start whitespace-normal text-left" disabled={busy} onClick={() => void send("maillyticket", { pipelineId: pipeline.id })}>{pipeline.name}</Button>)}</div> : destination ? <Command shouldFilter={false}><CommandInput aria-label="Rechercher une destination" placeholder="Rechercher un élément…" value={query} onValueChange={setQuery} maxLength={120} /><EntitySearchResults query={query} enabled app={destination} disabled={busy} onSelect={entity => void send(destination, { targetId: entity.id })} /></Command> : null}
    </DialogContent></Dialog>
  </>;
}
