import { useEffect, useState } from "react";
import { Plus, Archive, Ticket as TicketIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STATUS_LABELS, ticketReference, type Ticket, type TicketStatus } from "@/maillyticket/lib/ticket-types";
import { PipelineDialog } from "./pipeline-dialog";
import { TicketDetailsDialog } from "./ticket-details-dialog";
import { useWorkspace } from "./workspace-provider";
import { MetricsPanel } from "./metrics-panel";

type View = "tickets" | "pipelines" | "inboxes" | "clients" | "reports" | "automations" | "settings";
const titles: Record<View, string> = {
  tickets: "Tickets", pipelines: "Pipelines", inboxes: "Boîtes de réception",
  clients: "Clients", reports: "Rapports", automations: "Automatisations", settings: "Paramètres",
};

export function WorkspacePage({ view }: { view: View }) {
  const { data, search } = useWorkspace();
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [archived, setArchived] = useState(false);
  useEffect(() => {
    if (view !== "tickets") return;
    const id = new URLSearchParams(window.location.search).get("labItem");
    const ticket = data.tickets.find(item => item.id === id);
    if (ticket) { setSelectedTicket(ticket); setArchived(Boolean(ticket.archived_at)); }
  }, [view, data.tickets]);
  const query = search.trim().toLowerCase();
  const tickets = data.tickets.filter((ticket) => Boolean(ticket.archived_at) === archived && `${ticket.subject} ${ticket.sender_email ?? ""} ${ticketReference(ticket)}`.toLowerCase().includes(query));
  const pipelines = data.pipelines.filter((pipeline) => `${pipeline.name} ${pipeline.email_alias}`.toLowerCase().includes(query));
  const clients = data.clients.filter((client) => `${client.full_name ?? ""} ${client.email ?? ""} ${client.company ?? ""}`.toLowerCase().includes(query));

  return <section className="space-y-6">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-black">{titles[view]}</h1>
      {(view === "pipelines" || view === "inboxes") && <Button onClick={() => setCreateOpen(true)}><Plus />Nouveau pipeline</Button>}
    </header>
    {view === "tickets" && <div className="flex gap-2 border-b pb-3"><Button variant={archived ? "ghost" : "secondary"} aria-pressed={!archived} onClick={() => setArchived(false)}><TicketIcon />Tickets actifs</Button><Button variant={archived ? "secondary" : "ghost"} aria-pressed={archived} onClick={() => setArchived(true)}><Archive />Archives</Button></div>}
    {view === "tickets" && (tickets.length ? <div className="divide-y rounded-lg border bg-card">
      {tickets.map((ticket) => <Button key={ticket.id} variant="ghost" className="h-auto w-full justify-between gap-4 rounded-none px-4 py-4 text-left" onClick={() => setSelectedTicket(ticket)}>
        <span className="min-w-0"><span className="block truncate font-bold">{ticket.subject}</span><span className="block text-xs text-muted-foreground">{ticketReference(ticket)} · {ticket.sender_email}</span></span>
        <span className="mlt-status-pill shrink-0" data-status={ticket.status}>{STATUS_LABELS[ticket.status as TicketStatus]}</span>
      </Button>)}
    </div> : <p className="py-12 text-center text-muted-foreground">Aucun ticket</p>)}
    {(view === "pipelines" || view === "inboxes") && (pipelines.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {pipelines.map((pipeline) => <article key={pipeline.id} className="rounded-lg border bg-card p-5"><h2 className="font-extrabold">{pipeline.name}</h2><p className="mt-2 break-all text-sm text-muted-foreground">{pipeline.email_alias}</p><p className="mt-4 text-sm">{data.tickets.filter((ticket) => ticket.pipeline_id === pipeline.id && !ticket.archived_at).length} tickets actifs</p><PipelineDialog pipeline={pipeline}><Button variant="outline" className="mt-4">Configurer</Button></PipelineDialog></article>)}
    </div> : <p className="py-12 text-center text-muted-foreground">Aucun pipeline</p>)}
    {view === "clients" && (clients.length ? <div className="divide-y rounded-lg border bg-card">{clients.map((client) => <article key={client.id} className="p-4"><h2 className="font-bold">{client.full_name || client.email || "Client"}</h2><p className="break-all text-sm text-muted-foreground">{client.email}</p>{client.company && <p className="text-sm">{client.company}</p>}{client.phone && <p className="text-sm">{client.phone}</p>}</article>)}</div> : <p className="py-12 text-center text-muted-foreground">Aucun client</p>)}
    {view === "reports" && <MetricsPanel />}
    {view === "reports" && <dl className="divide-y">{Object.entries(STATUS_LABELS).map(([status, label]) => <div key={status} className="flex justify-between py-4"><dt>{label}</dt><dd className="font-extrabold">{data.tickets.filter((ticket) => ticket.status === status).length}</dd></div>)}</dl>}
    {view === "automations" && <dl className="space-y-4"><div><dt className="font-bold">Analyse des e-mails</dt><dd className="mt-1 text-sm text-muted-foreground">{data.tickets.filter((ticket) => ticket.ai_status === "completed").length} analyses terminées · {data.tickets.filter((ticket) => ticket.ai_status === "pending").length} en attente</dd></div><div><dt className="font-bold">Mailgun</dt><dd className="mt-1 text-sm text-muted-foreground">Connexion non configurée</dd></div></dl>}
    {view === "settings" && <dl className="divide-y"><div className="py-4"><dt className="text-sm text-muted-foreground">Nom</dt><dd className="mt-1 font-bold">{[data.profile?.first_name, data.profile?.last_name].filter(Boolean).join(" ") || "—"}</dd></div><div className="py-4"><dt className="text-sm text-muted-foreground">E-mail</dt><dd className="mt-1 break-all font-bold">{data.email}</dd></div></dl>}
    <PipelineDialog open={createOpen} onOpenChange={setCreateOpen} />
    <TicketDetailsDialog ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
  </section>;
}