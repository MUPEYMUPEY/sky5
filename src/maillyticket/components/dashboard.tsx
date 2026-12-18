import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Bot,
  Check,
  ChevronDown,
  Clock3,
  Headphones,
  Inbox,
  Mail,
  MoreHorizontal,
  Plus,
  SearchX,
  Sparkles,
  Ticket as TicketIcon,
  Users,
  Workflow,
} from "lucide-react";
import { useMemo, useState, type DragEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { updateTicketStatus } from "@/maillyticket/lib/tickets.functions";
import { asAiDetected, STATUS_LABELS, TICKET_STATUSES, ticketReference, type Ticket, type TicketStatus } from "@/maillyticket/lib/ticket-types";
import { customColumns, isActiveTicket } from "@/maillyticket/lib/ticket-workflow";
import { cn } from "@/lib/utils";

import { EmptyState } from "./empty-state";
import { PipelineDialog } from "./pipeline-dialog";
import { PipelineIcon } from "./pipeline-icon";
import { TicketDetailsDialog } from "./ticket-details-dialog";
import { useWorkspace } from "./workspace-provider";
import { MetricsPanel } from "./metrics-panel";

const statusIcons = { new: Mail, in_progress: Clock3, waiting_client: Clock3, resolving: Sparkles, resolved: Check };

function formatRelative(value: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 60) return "à l’instant";
  if (seconds < 3600) return `il y a ${Math.floor(seconds / 60)} min`;
  if (seconds < 86400) return `il y a ${Math.floor(seconds / 3600)} h`;
  return `il y a ${Math.floor(seconds / 86400)} j`;
}

function MiniBars({ tickets, tone }: { tickets: Ticket[]; tone: string }) {
  const values = Array.from({ length: 6 }, (_, index) => {
    const day = new Date(); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() - (5 - index));
    const next = new Date(day); next.setDate(next.getDate() + 1);
    return tickets.filter((ticket) => { const created = new Date(ticket.created_at); return created >= day && created < next; }).length;
  });
  const max = Math.max(...values, 1);
  return <div className={cn("flex h-10 items-end gap-1", tone)} aria-hidden="true">{values.map((value, index) => <span key={index} className="w-1.5 rounded-t-sm bg-current opacity-70" style={{ height: `${value ? Math.max(25, (value / max) * 100) : 12}%`, opacity: value ? undefined : 0.18 }} />)}</div>;
}

export function Dashboard() {
  const { data, search, selectedPipelineId, setSelectedPipelineId, refresh } = useWorkspace();
  const updateStatus = useServerFn(updateTicketStatus);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [movingTicket, setMovingTicket] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const selectedPipeline = data.pipelines.find((pipeline) => pipeline.id === selectedPipelineId) ?? null;
  const columns = [...TICKET_STATUSES.map((id) => ({ id, name: STATUS_LABELS[id], color: "cyan" })), ...customColumns(selectedPipeline?.custom_columns)];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredTickets = useMemo(() => data.tickets.filter((ticket) => {
    const client = data.clients.find((item) => item.id === ticket.client_id);
    return isActiveTicket(ticket) && (!normalizedSearch || `${ticket.subject} ${ticketReference(ticket)} ${client?.full_name ?? ""} ${client?.email ?? ""} ${ticket.sender_email ?? ""}`.toLowerCase().includes(normalizedSearch));
  }), [data.tickets, data.clients, normalizedSearch]);
  const boardTickets = selectedPipelineId ? filteredTickets.filter((ticket) => ticket.pipeline_id === selectedPipelineId) : [];
  const latestAnalyzed = filteredTickets.find((ticket) => ticket.ai_summary || ticket.ai_status === "completed") ?? filteredTickets[0] ?? null;

  function clientFor(ticket: Ticket) { return data.clients.find((client) => client.id === ticket.client_id); }
  function pipelineFor(ticket: Ticket) { return data.pipelines.find((pipeline) => pipeline.id === ticket.pipeline_id); }

  function drop(event: DragEvent, column: string) {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/ticket-id");
    const ticket = data.tickets.find((item) => item.id === id);
    if (!ticket || (ticket.column_id ?? ticket.status) === column) return;
    setMovingTicket(id);
    const builtin = TICKET_STATUSES.find((status) => status === column);
    void updateStatus({ data: { id, status: builtin ?? "in_progress", columnId: builtin ? null : column } }).then(refresh).then(() => toast.success("Statut mis à jour")).catch(() => toast.error("Déplacement impossible")).finally(() => setMovingTicket(null));
  }

  const newTickets = filteredTickets.filter((ticket) => ticket.status === "new");
  const activeTickets = filteredTickets.filter((ticket) => ticket.status !== "new" && ticket.status !== "resolved");
  const resolvedTickets = filteredTickets.filter((ticket) => ticket.status === "resolved");
  const stats = [
    { label: "Nouveaux tickets", value: String(newTickets.length), icon: Mail, tone: "text-brand-cyan", soft: "bg-brand-cyan/15", tickets: newTickets },
    { label: "Tickets en cours", value: String(activeTickets.length), icon: Clock3, tone: "text-brand-blue", soft: "bg-brand-blue/15", tickets: activeTickets },
    { label: "Tickets résolus", value: String(resolvedTickets.length), icon: Check, tone: "text-brand-mint", soft: "bg-brand-mint/20", tickets: resolvedTickets },
    { label: "Satisfaction client", value: "—", icon: Users, tone: "text-brand-violet", soft: "bg-brand-violet/12", tickets: [] },
  ];

  return <div className="mx-auto max-w-[1600px]">
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <article key={stat.label} className="mlt-glass-card flex min-h-[86px] items-center gap-3 rounded-2xl px-4 py-3"><span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", stat.soft, stat.tone)}><stat.icon className="size-5" strokeWidth={2} /></span><div className="min-w-0"><div className="flex items-baseline gap-2"><strong className="text-[26px] font-black leading-none tracking-[-0.04em]">{stat.value}</strong><span className="text-[9px] font-bold text-brand-mint">{stat.label === "Satisfaction client" ? "Non mesurée" : "Temps réel"}</span></div><p className="mt-1.5 truncate text-[11px] font-semibold text-muted-foreground">{stat.label}</p></div><div className="ml-auto"><MiniBars tickets={stat.tickets} tone={stat.tone} /></div></article>)}</section>

    <div className="mt-5"><MetricsPanel pipelineId={selectedPipelineId} /></div>

    <section className="mt-5">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-[25px] font-black tracking-[-0.035em]">Pipelines</h1><p className="mt-0.5 text-[11px] font-medium text-muted-foreground">Gérez vos tickets par département, avec des boîtes de réception dédiées.</p></div><div className="flex gap-2"><div className="relative"><Headphones className="absolute left-3 top-2.5 size-4 text-muted-foreground" /><select aria-label="Pipeline affiché" value={selectedPipelineId ?? ""} onChange={(event) => setSelectedPipelineId(event.target.value || null)} className="h-9 min-w-44 appearance-none rounded-xl border bg-card pl-9 pr-8 text-[11px] font-bold shadow-mlt-card outline-none"><option value="">Aucun pipeline</option>{data.pipelines.map((pipeline) => <option key={pipeline.id} value={pipeline.id}>{pipeline.name}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-3 size-3 text-muted-foreground" /></div><Button onClick={() => setCreateOpen(true)} className="h-9 rounded-xl bg-mlt-gradient-brand px-4 text-[11px] font-extrabold text-primary-foreground shadow-mlt-brand"><Plus />Créer un pipeline</Button></div></div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {data.pipelines.map((pipeline) => <div key={pipeline.id} data-accent={pipeline.color} className={cn("mlt-glass-card group flex min-w-[174px] flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5", selectedPipelineId === pipeline.id && "mlt-pipeline-active")}><button onClick={() => setSelectedPipelineId(pipeline.id)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg mlt-pipeline-icon"><PipelineIcon name={pipeline.icon} className="size-4" /></span><span className="min-w-0"><span className="block truncate text-[11px] font-extrabold">{pipeline.name}</span><span className="block text-[10px] text-muted-foreground">{data.tickets.filter((ticket) => ticket.pipeline_id === pipeline.id).length} ticket{data.tickets.filter((ticket) => ticket.pipeline_id === pipeline.id).length > 1 ? "s" : ""}</span></span></button><PipelineDialog pipeline={pipeline}><button className="rounded-md p-1 text-muted-foreground opacity-60 hover:bg-accent hover:opacity-100" aria-label={`Configurer ${pipeline.name}`}><MoreHorizontal className="size-4" /></button></PipelineDialog></div>)}
        <button onClick={() => setCreateOpen(true)} className="mlt-glass-card flex min-w-11 items-center justify-center rounded-xl text-muted-foreground hover:text-primary" aria-label="Ajouter un pipeline"><Plus className="size-4" /></button>
      </div>
    </section>

    <div className="mt-2 grid gap-4 2xl:grid-cols-[minmax(0,1fr)_180px]">
      <section className="min-w-0 overflow-x-auto"><div className="flex w-max min-w-full gap-3">{columns.map((column) => {
        const status = TICKET_STATUSES.find((status) => status === column.id);
        const StatusIcon = status ? statusIcons[status] : Workflow;
        const tickets = boardTickets.filter((ticket) => (ticket.column_id ?? ticket.status) === column.id);
        return <div key={column.id} data-status={status ?? "in_progress"} data-accent={column.color} className="mlt-status-column w-[180px] shrink-0 min-h-[244px] rounded-xl px-2 pb-2 pt-2.5" onDragOver={(event) => event.preventDefault()} onDrop={(event) => drop(event, column.id)}>
          <div className="mb-2.5 flex items-center gap-2 px-1"><StatusIcon className={status ? "size-3.5 text-[var(--status-color)]" : "size-3.5 text-[var(--pipeline-color)]"} /><h2 className="text-[11px] font-extrabold">{column.name}</h2><span className="ml-auto text-[10px] font-bold text-muted-foreground">{tickets.length}</span><MoreHorizontal className="size-3.5 text-muted-foreground" /></div>
          <div className="space-y-2">{tickets.map((ticket) => { const client = clientFor(ticket); return <button key={ticket.id} draggable onDragStart={(event) => event.dataTransfer.setData("text/ticket-id", ticket.id)} onClick={() => setSelectedTicket(ticket)} className={cn("mlt-glass-card w-full rounded-xl p-3 text-left transition hover:-translate-y-0.5 hover:shadow-mlt-float", movingTicket === ticket.id && "opacity-50")}><span className="block truncate text-[11px] font-extrabold">{ticket.subject}</span><span className="mt-1.5 block text-[9px] font-semibold text-muted-foreground">{ticketReference(ticket)}</span><span className="mt-2.5 flex items-center gap-1.5"><span className="flex size-5 items-center justify-center rounded-full bg-accent text-[8px] font-black text-primary">{(client?.full_name ?? client?.email ?? "?").slice(0, 1).toUpperCase()}</span><span className="min-w-0 flex-1 truncate text-[9px] font-semibold text-muted-foreground">{client?.full_name || client?.email || "Client non identifié"}</span><span className="text-[8px] text-muted-foreground">{formatRelative(ticket.received_at)}</span></span></button>; })}
            {tickets.length === 0 && <div className="flex h-[58px] items-center justify-center rounded-xl border border-dashed border-border/80 text-[9px] font-semibold text-muted-foreground">Déposez un ticket ici</div>}
          </div>
        </div>;
      })}{selectedPipeline && <PipelineDialog pipeline={selectedPipeline}><Button variant="outline" className="w-[180px] shrink-0 self-start"><Plus />Ajouter une colonne</Button></PipelineDialog>}</div></section>

      <aside className="mlt-glass-card h-fit rounded-2xl p-3"><div className="flex items-center justify-between"><h2 className="text-[11px] font-black leading-tight">Boîtes de<br />réception</h2><Link to="/maillyticket/inboxes" className="rounded-md bg-brand-cyan/15 px-2 py-1 text-[9px] font-bold text-brand-blue">Gérer</Link></div><p className="mt-1 text-[9px] text-muted-foreground">{data.pipelines.length} alias configuré{data.pipelines.length > 1 ? "s" : ""}</p><div className="mt-3 space-y-3">{data.pipelines.slice(0, 5).map((pipeline) => <div key={pipeline.id} data-accent={pipeline.color} className="flex gap-2"><span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg mlt-pipeline-icon"><Mail className="size-3.5" /></span><div className="min-w-0 flex-1"><p className="truncate text-[9px] font-extrabold" title={pipeline.email_alias}>{pipeline.email_alias}</p><p className="truncate text-[9px] text-muted-foreground">{pipeline.name}</p></div><span className={cn("mt-1 size-1.5 rounded-full", pipeline.is_active ? "bg-brand-mint" : "bg-muted-foreground")} /></div>)}{!data.pipelines.length && <p className="py-5 text-center text-[10px] leading-4 text-muted-foreground">Les alias de vos pipelines apparaîtront ici.</p>}</div></aside>
    </div>

    <div className="mt-4 grid gap-4 xl:grid-cols-2">
      <section className="mlt-glass-card min-w-0 rounded-2xl p-4"><div className="mb-3 flex items-center justify-between"><h2 className="text-[12px] font-black">Tickets récents</h2><Link to="/maillyticket/tickets" className="text-[10px] font-bold text-muted-foreground hover:text-primary">Voir tout</Link></div>{filteredTickets.length ? <div className="overflow-x-auto"><table className="w-full min-w-[550px] text-left"><thead><tr className="border-b text-[9px] text-muted-foreground"><th className="pb-2 font-semibold">#</th><th className="pb-2 font-semibold">Sujet</th><th className="pb-2 font-semibold">Client</th><th className="pb-2 font-semibold">Pipeline</th><th className="pb-2 font-semibold">Statut</th><th className="pb-2 font-semibold">Reçu le</th></tr></thead><tbody>{filteredTickets.slice(0, 5).map((ticket) => <tr key={ticket.id} onClick={() => setSelectedTicket(ticket)} className="cursor-pointer border-b border-border/50 text-[9px] last:border-0 hover:bg-accent/45"><td className="py-2.5 font-semibold text-muted-foreground">{ticketReference(ticket)}</td><td className="max-w-36 truncate py-2.5 font-bold">{ticket.subject}</td><td className="max-w-28 truncate py-2.5">{clientFor(ticket)?.full_name || clientFor(ticket)?.email || "—"}</td><td className="py-2.5"><span data-accent={pipelineFor(ticket)?.color} className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-[var(--pipeline-color)]" />{pipelineFor(ticket)?.name ?? "—"}</span></td><td className="py-2.5"><span className="mlt-status-pill" data-status={ticket.status}>{STATUS_LABELS[ticket.status as TicketStatus]}</span></td><td className="py-2.5 whitespace-nowrap text-muted-foreground">{formatRelative(ticket.received_at)}</td></tr>)}</tbody></table></div> : <EmptyState compact icon={TicketIcon} title="Aucun ticket" description="Les demandes reçues sur vos alias s’afficheront ici." />}</section>

      <section className="mlt-glass-card rounded-2xl p-4"><div className="flex items-center gap-2"><span className="flex size-6 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue"><Sparkles className="size-3.5" /></span><h2 className="text-[12px] font-black">Analyse intelligente du dernier email</h2>{latestAnalyzed && <button onClick={() => setSelectedTicket(latestAnalyzed)} className="ml-auto rounded-lg bg-accent px-2 py-1 text-[9px] font-bold text-primary">Voir l’email</button>}</div>{latestAnalyzed ? <div className="mt-3"><p className="line-clamp-3 rounded-xl border-l-2 border-brand-blue/40 bg-accent/45 px-3 py-2 text-[10px] italic leading-4 text-muted-foreground">{latestAnalyzed.ai_summary || latestAnalyzed.body_text || "Message sans texte extrait"}</p><div className="mt-3 grid grid-cols-2 gap-3"><div className="flex gap-2"><Users className="mt-0.5 size-4 text-brand-blue" /><div><p className="text-[9px] text-muted-foreground">Client</p><p className="text-[10px] font-extrabold">{clientFor(latestAnalyzed)?.full_name || "Non détecté"}</p><p className="truncate text-[9px] text-muted-foreground">{clientFor(latestAnalyzed)?.email || latestAnalyzed.sender_email || "—"}</p></div></div><div className="flex gap-2"><Bot className="mt-0.5 size-4 text-brand-blue" /><div><p className="text-[9px] text-muted-foreground">Sujet détecté</p><p className="line-clamp-2 text-[10px] font-extrabold">{asAiDetected(latestAnalyzed.ai_detected).subject || latestAnalyzed.subject}</p></div></div><div className="flex gap-2"><Inbox className="mt-0.5 size-4 text-brand-violet" /><div><p className="text-[9px] text-muted-foreground">Entreprise</p><p className="text-[10px] font-extrabold">{clientFor(latestAnalyzed)?.company || "Non détectée"}</p></div></div><div className="flex gap-2"><Headphones className="mt-0.5 size-4 text-brand-blue" /><div><p className="text-[9px] text-muted-foreground">Pipeline</p><p className="text-[10px] font-extrabold">{pipelineFor(latestAnalyzed)?.name}</p><p className="truncate text-[9px] text-muted-foreground">{latestAnalyzed.recipient_email}</p></div></div></div></div> : <EmptyState compact icon={Sparkles} title="En attente du premier e-mail" description="L’IA détectera automatiquement les coordonnées du client, sans bloquer si une information manque." />}</section>
    </div>

    {normalizedSearch && !filteredTickets.length && <div className="mt-4 mlt-glass-card rounded-2xl"><EmptyState icon={SearchX} title="Aucun résultat" description={`Aucun ticket ne correspond à « ${search} ».`} /></div>}
    <PipelineDialog open={createOpen} onOpenChange={setCreateOpen} />
    <TicketDetailsDialog ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
  </div>;
}
