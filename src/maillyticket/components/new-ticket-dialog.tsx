import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, Plus } from "lucide-react";
import { FormEvent, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createTicket } from "@/maillyticket/lib/tickets.functions";

import { useWorkspace } from "./workspace-provider";

export function NewTicketDialog({ children }: { children: ReactNode }) {
  const { data, selectedPipelineId, refresh } = useWorkspace();
  const create = useServerFn(createTicket);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pipelineId, setPipelineId] = useState(selectedPipelineId ?? "");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientName, setClientName] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!pipelineId) { toast.error("Créez d’abord un pipeline"); return; }
    setLoading(true);
    try {
      await create({ data: { pipelineId, subject, body, clientEmail, clientName } });
      toast.success("Ticket créé");
      setOpen(false);
      setSubject(""); setBody(""); setClientEmail(""); setClientName("");
      await refresh();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Création impossible"); }
    finally { setLoading(false); }
  }

  return <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild>{children}</DialogTrigger><DialogContent className="rounded-2xl sm:max-w-xl"><DialogHeader><DialogTitle className="text-xl font-black">Nouveau ticket</DialogTitle><DialogDescription>Créez une demande manuellement. Seul le pipeline est obligatoire.</DialogDescription></DialogHeader><form onSubmit={submit} className="space-y-4 pt-2"><label className="block space-y-1.5 text-xs font-bold">Pipeline<select required value={pipelineId} onChange={(e) => setPipelineId(e.target.value)} className="h-10 w-full rounded-xl border bg-card px-3 text-sm"><option value="">Choisir un pipeline</option>{data.pipelines.map((pipeline) => <option key={pipeline.id} value={pipeline.id}>{pipeline.name}</option>)}</select></label><label className="block space-y-1.5 text-xs font-bold">Objet<Input value={subject} onChange={(e) => setSubject(e.target.value)} className="h-10 rounded-xl" placeholder="Objet de la demande" /></label><label className="block space-y-1.5 text-xs font-bold">Message<textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} className="w-full rounded-xl border bg-card px-3 py-2 text-sm outline-none focus:border-ring" placeholder="Décrivez la demande…" /></label><div className="grid gap-4 sm:grid-cols-2"><label className="space-y-1.5 text-xs font-bold">Nom du client<Input value={clientName} onChange={(e) => setClientName(e.target.value)} className="h-10 rounded-xl" placeholder="Facultatif" /></label><label className="space-y-1.5 text-xs font-bold">E-mail du client<Input type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} className="h-10 rounded-xl" placeholder="Facultatif" /></label></div><div className="flex justify-end"><Button disabled={loading || !data.pipelines.length} className="rounded-xl bg-mlt-gradient-brand text-primary-foreground">{loading ? <LoaderCircle className="animate-spin" /> : <Plus />}Créer le ticket</Button></div></form></DialogContent></Dialog>;
}
