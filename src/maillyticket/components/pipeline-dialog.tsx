import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, Plus, ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createPipeline, updatePipeline } from "@/maillyticket/lib/tickets.functions";
import { configuredColumns, customColumns, type CustomColumn } from "@/maillyticket/lib/ticket-workflow";
import { TICKET_STATUSES, STATUS_LABELS, type TicketStatus } from "@/maillyticket/lib/ticket-types";
import type { Pipeline } from "@/maillyticket/lib/ticket-types";
import { cn } from "@/lib/utils";

import { PipelineIcon } from "./pipeline-icon";
import { useWorkspace } from "./workspace-provider";

const colors = ["cyan", "violet", "mint", "amber", "pink", "blue"] as const;
const icons = ["headphones", "credit-card", "users", "heart", "monitor", "building"] as const;

export function PipelineDialog({ pipeline, children, open: controlledOpen, onOpenChange }: { pipeline?: Pipeline; children?: ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void }) {
  const { refresh, setSelectedPipelineId } = useWorkspace();
  const create = useServerFn(createPipeline);
  const update = useServerFn(updatePipeline);
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [alias, setAlias] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState<(typeof colors)[number]>("cyan");
  const [columns, setColumns] = useState<CustomColumn[]>([]);
  const [builtins, setBuiltins] = useState<CustomColumn[]>([]);
  const [icon, setIcon] = useState<(typeof icons)[number]>("headphones");

  useEffect(() => {
    if (!open) return;
    setColumns(customColumns(pipeline?.custom_columns));
    const saved = configuredColumns(pipeline?.custom_columns);
    setBuiltins(TICKET_STATUSES.map((status) => saved.find((column) => column.id === status) ?? { id: status, name: STATUS_LABELS[status], color: "cyan" }));
    setName(pipeline?.name ?? "");
    setDepartment(pipeline?.department ?? "");
    setAlias(pipeline?.email_alias ?? "");
    setDescription(pipeline?.description ?? "");
    setColor((pipeline?.color as (typeof colors)[number]) ?? "cyan");
    setIcon((pipeline?.icon as (typeof icons)[number]) ?? "headphones");
  }, [open, pipeline]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      const payload = { name, department, emailAlias: alias, description, color, icon, customColumns: [...builtins.filter((column) => column.autoEmailEnabled || column.emailSubject || column.emailBody || column.qualification), ...columns] };
      const result = pipeline ? await update({ data: { id: pipeline.id, ...payload } }) : await create({ data: payload });
      toast.success(pipeline ? "Pipeline mis à jour" : "Pipeline créé");
      setSelectedPipelineId(result.id);
      setOpen(false);
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible d’enregistrer le pipeline");
    } finally {
      setLoading(false);
    }
  }

  return <Dialog open={open} onOpenChange={setOpen}>
    {children && <DialogTrigger asChild>{children}</DialogTrigger>}
    <DialogContent className="max-h-[92vh] overflow-y-auto rounded-2xl sm:max-w-xl">
      <DialogHeader><DialogTitle className="text-xl font-black">{pipeline ? "Configurer le pipeline" : "Créer un pipeline"}</DialogTitle><DialogDescription>Définissez le département et l’alias qui acheminera automatiquement les e-mails vers ce pipeline.</DialogDescription></DialogHeader>
      <form onSubmit={submit} className="space-y-4 pt-2">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-xs font-bold">Nom du pipeline<Input required value={name} onChange={(e) => setName(e.target.value)} className="h-10 rounded-xl" placeholder="Support Client" /></label>
          <label className="space-y-1.5 text-xs font-bold">Département<Input value={department} onChange={(e) => setDepartment(e.target.value)} className="h-10 rounded-xl" placeholder="Service clients" /></label>
        </div>
        <label className="block space-y-1.5 text-xs font-bold">Alias e-mail de réception<Input required type="email" value={alias} onChange={(e) => setAlias(e.target.value)} className="h-10 rounded-xl" placeholder="support@votreentreprise.com" /><span className="block text-[11px] font-medium leading-4 text-muted-foreground">Les nouvelles demandes arrivent ici ; les réponses rejoignent leur conversation.</span></label>
        <label className="block space-y-1.5 text-xs font-bold">Description <span className="font-medium text-muted-foreground">(facultatif)</span><textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full rounded-xl border bg-card px-3 py-2 text-sm outline-none focus:border-ring" placeholder="Demandes entrantes du service client" /></label>
        <div><p className="mb-2 text-xs font-bold">Couleur</p><div className="flex gap-2">{colors.map((item) => <button key={item} type="button" data-accent={item} aria-label={`Couleur ${item}`} onClick={() => setColor(item)} className={cn("size-8 rounded-full border-4 border-card bg-[var(--pipeline-color)] shadow-mlt-card outline-none transition", color === item && "ring-2 ring-ring")} />)}</div></div>
        <div><p className="mb-2 text-xs font-bold">Icône</p><div className="flex flex-wrap gap-2">{icons.map((item) => <button key={item} type="button" data-accent={color} aria-label={`Icône ${item}`} onClick={() => setIcon(item)} className={cn("flex size-10 items-center justify-center rounded-xl mlt-pipeline-icon", icon === item && "mlt-pipeline-active border")}><PipelineIcon name={item} /></button>)}</div></div>
        <section className="space-y-3 border-t pt-4"><h3 className="text-sm font-bold">Colonnes du pipeline</h3>
          <div className="space-y-2">{builtins.map((column) => <div key={column.id} className="space-y-2"><span className="mlt-status-pill" data-status={column.id}>{STATUS_LABELS[column.id as TicketStatus]}</span><ColumnAutomation column={column} allColumns={[...builtins, ...columns]} onChange={(next) => setBuiltins(builtins.map((item) => item.id === column.id ? next : item))} /></div>)}</div>
          {columns.map((column, index) => <div key={column.id} className="flex flex-wrap items-center gap-2">
            <Input aria-label={`Nom de la colonne ${index + 1}`} value={column.name} maxLength={80} required onChange={(event) => setColumns(columns.map((item) => item.id === column.id ? { ...item, name: event.target.value } : item))} className="min-w-28 flex-1" />
            <select aria-label={`Couleur de la colonne ${index + 1}`} value={column.color} onChange={(event) => setColumns(columns.map((item) => item.id === column.id ? { ...item, color: event.target.value as CustomColumn["color"] } : item))} className="h-9 rounded-lg border bg-card text-xs">{colors.map((color) => <option key={color} value={color}>{color}</option>)}</select>
            <Button type="button" variant="ghost" size="icon" aria-label="Monter la colonne" disabled={index === 0} onClick={() => setColumns((items) => { const next = [...items]; const previous = next[index - 1]; if (previous) { next[index - 1] = column; next[index] = previous; } return next; })}><ArrowUp /></Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Descendre la colonne" disabled={index === columns.length - 1} onClick={() => setColumns((items) => { const next = [...items]; const following = next[index + 1]; if (following) { next[index + 1] = column; next[index] = following; } return next; })}><ArrowDown /></Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Supprimer la colonne" onClick={() => setColumns(columns.filter((item) => item.id !== column.id))}><Trash2 /></Button>
            <div className="basis-full"><ColumnAutomation column={column} allColumns={[...builtins, ...columns]} onChange={(next) => setColumns(columns.map((item) => item.id === column.id ? next : item))} /></div>
          </div>)}
          <Button type="button" variant="outline" onClick={() => setColumns([...columns, { id: crypto.randomUUID(), name: "", color: "cyan" }])}><Plus />Ajouter une colonne</Button>
        </section><div className="flex justify-end gap-2 pt-2"><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Annuler</Button><Button disabled={loading} className="rounded-xl bg-mlt-gradient-brand text-primary-foreground shadow-mlt-brand">{loading ? <LoaderCircle className="animate-spin" /> : <Plus />}{pipeline ? "Enregistrer" : "Créer le pipeline"}</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}

const textareaClass = "w-full rounded-xl border bg-card px-3 py-2 text-sm outline-none focus:border-ring";
function ColumnAutomation({ column, allColumns, onChange }: { column: CustomColumn; allColumns: CustomColumn[]; onChange: (column: CustomColumn) => void }) {
  const q = column.qualification ?? { enabled: false, requirements: "", tone: "Professionnel et cordial", completeColumnId: "in_progress" };
  const setQ = (patch: Partial<typeof q>) => onChange({ ...column, qualification: { ...q, ...patch } });
  return <details className="rounded-xl border bg-muted/20 px-3 py-2 text-xs">
    <summary className="cursor-pointer font-bold">Automatisations{column.autoEmailEnabled ? " · e-mail actif" : ""}{column.id === "new" && q.enabled ? " · qualification IA" : ""}</summary>
    <div className="mt-3 space-y-3">
      <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={Boolean(column.autoEmailEnabled)} onChange={(e) => onChange({ ...column, autoEmailEnabled: e.target.checked })} />Envoyer un e-mail automatique à l’entrée dans cette colonne</label>
      {column.autoEmailEnabled && <>
        <label className="block space-y-1 font-bold">Sujet<Input value={column.emailSubject ?? ""} maxLength={300} onChange={(e) => onChange({ ...column, emailSubject: e.target.value })} placeholder="Votre demande {{ticket_number}}" /></label>
        <label className="block space-y-1 font-bold">Message<textarea rows={4} maxLength={20000} value={column.emailBody ?? ""} onChange={(e) => onChange({ ...column, emailBody: e.target.value })} className={textareaClass} placeholder="Bonjour {{client_name}}, …" /></label>
        <p className="text-[11px] text-muted-foreground">Variables : {"{{client_name}}"}, {"{{ticket_number}}"}, {"{{ticket_subject}}"}, {"{{column_name}}"}</p>
      </>}
      {column.id === "new" && <div className="space-y-3 border-t pt-3">
        <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={q.enabled} onChange={(e) => setQ({ enabled: e.target.checked })} />Qualification IA des nouvelles demandes</label>
        {q.enabled && <>
          <label className="block space-y-1 font-bold">Critères / informations exigées<textarea rows={3} maxLength={2000} value={q.requirements} onChange={(e) => setQ({ requirements: e.target.value })} className={textareaClass} placeholder="Numéro de commande, adresse de livraison…" /></label>
          <label className="block space-y-1 font-bold">Ton souhaité<Input value={q.tone} maxLength={500} onChange={(e) => setQ({ tone: e.target.value })} /></label>
          <label className="block space-y-1 font-bold">Colonne quand le dossier est complet<select value={q.completeColumnId} onChange={(e) => setQ({ completeColumnId: e.target.value })} className="h-9 w-full rounded-lg border bg-card px-2 font-medium">{allColumns.filter((item) => item.id !== "new").map((item) => <option key={item.id} value={item.id}>{item.name || "Colonne sans nom"}</option>)}</select></label>
        </>}
      </div>}
    </div>
  </details>;
}
