import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Archive, ArrowDown, Bot, CalendarClock, NotebookPen, Phone, Download, History, LoaderCircle, Mail, Paperclip, RefreshCw, Send, Undo2, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { addTicketActivity, analyzeTicket, archiveTicket, getOriginalEmail, getTicketThread, replyToTicket, updateTicketStatus } from "@/maillyticket/lib/tickets.functions";
import { asAiDetected, STATUS_LABELS, TICKET_STATUSES, ticketReference, type Attachment, type Ticket } from "@/maillyticket/lib/ticket-types";
import { canArchive, customColumns, splitQuotedText } from "@/maillyticket/lib/ticket-workflow";
import { useWorkspace } from "./workspace-provider";
import { EntityTools } from "@/components/lab/EntityTools";

const stamp = (value: string) => new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "medium" }).format(new Date(value));
function saveText(text: string, filename: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "message/rfc822" }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.click();
  URL.revokeObjectURL(url);
}
async function downloadAttachment(file: Attachment) {
  const { data, error } = await supabase.storage.from("mlt-ticket-emails").createSignedUrl(file.storage_path, 60);
  if (error) { toast.error("Pièce jointe indisponible"); return; }
  const anchor = document.createElement("a"); anchor.href = data.signedUrl; anchor.download = file.filename; anchor.target = "_blank"; anchor.rel = "noreferrer"; anchor.click();
}
function AttachmentLink({ file }: { file: Attachment }) {
  return <Button variant="outline" className="h-auto max-w-full justify-start gap-2 py-2 text-left" onClick={() => void downloadAttachment(file)}><Download className="size-3 shrink-0" /><span className="min-w-0 break-all whitespace-normal text-xs">{file.filename}</span><span className="shrink-0 text-xs text-muted-foreground">{Math.ceil(file.size_bytes / 1024)} Ko</span></Button>;
}
function EmailBody({ body }: { body: string }) {
  const { text, quoted } = splitQuotedText(body);
  return <><p className="whitespace-pre-wrap break-words text-sm leading-6 [overflow-wrap:anywhere]">{text || "Message sans texte"}</p>{quoted && <details className="mt-3 text-xs text-muted-foreground"><summary className="cursor-pointer">Afficher le texte cité</summary><p className="mt-2 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{quoted}</p></details>}</>;
}

export function TicketDetailsDialog({ ticket, onClose }: { ticket: Ticket | null; onClose: () => void }) {
  const { data } = useWorkspace();
  const current = data.tickets.find((item) => item.id === ticket?.id) ?? ticket;
  return <Dialog open={Boolean(current)} onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent className="flex h-[94dvh] max-h-[100dvh] w-[96vw] max-w-[1200px] flex-col gap-0 overflow-hidden rounded-lg p-0 sm:max-w-[1200px]">{current && <TicketWorkspace key={current.id} ticket={current} />}</DialogContent></Dialog>;
}
function TicketWorkspace({ ticket }: { ticket: Ticket }) {
  const { data, refresh } = useWorkspace();
  const queryClient = useQueryClient();
  const fetchThread = useServerFn(getTicketThread);
  const analyze = useServerFn(analyzeTicket);
  const updateStatus = useServerFn(updateTicketStatus);
  const getOriginal = useServerFn(getOriginalEmail);
  const archive = useServerFn(archiveTicket);
  const reply = useServerFn(replyToTicket);
  const addActivity = useServerFn(addTicketActivity);
  const [activityKind, setActivityKind] = useState<"note" | "call" | "appointment">("note");
  const [activityText, setActivityText] = useState("");
  const [activityDate, setActivityDate] = useState("");
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState<"conversation" | "activity">("conversation");
  const [visibleCount, setVisibleCount] = useState(20);
  const endRef = useRef<HTMLDivElement>(null);
  const thread = useQuery({ queryKey: ["ticket-thread", ticket.id], queryFn: () => fetchThread({ data: { id: ticket.id } }) });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let subscribed = false;
    const invalidate = () => { clearTimeout(timer); timer = setTimeout(() => { void queryClient.invalidateQueries({ queryKey: ["ticket-thread", ticket.id] }); void queryClient.invalidateQueries({ queryKey: ["workspace"] }); }, 140); };
    const channel = supabase.channel(`ticket:${ticket.id}`, { config: { private: true } }).on("broadcast", { event: "changed" }, invalidate).subscribe((status) => {
      if (status === "SUBSCRIBED") {
        const state = queryClient.getQueryState(["ticket-thread", ticket.id]);
        if (subscribed || (state && state.fetchStatus !== "fetching" && Date.now() - state.dataUpdatedAt > 10000)) invalidate();
        subscribed = true;
      }
    });
    return () => { clearTimeout(timer); void supabase.removeChannel(channel); };
  }, [ticket.id, queryClient]);
  const client = data.clients.find((item) => item.id === ticket.client_id);
  const pipeline = data.pipelines.find((item) => item.id === ticket.pipeline_id);
  const columns = customColumns(pipeline?.custom_columns);
  const detected = asAiDetected(ticket.ai_detected);
  const attachments = thread.data?.attachments ?? [];
  const messages = thread.data?.messages ?? [];
  const activities = thread.data?.activities ?? [];
  const labels: Record<string, string> = { created: "Ticket créé", email_received: "E-mail reçu", email_sent: "E-mail accepté par Mailgun", archived: "Ticket archivé", restored: "Ticket restauré", ai_analysis: "Analyse IA", status_changed: "Statut modifié", note: "Note interne", call: "Appel téléphonique", appointment: "Rendez-vous" };
  const statusName = (value: unknown) => typeof value === "string" ? columns.find((column) => column.id === value)?.name ?? STATUS_LABELS[value as keyof typeof STATUS_LABELS] ?? value : "—";
  const activityDetail = (details: unknown) => {
    if (!details || typeof details !== "object") return "";
    if ("from" in details && "to" in details) return `${statusName(details.from)} → ${statusName(details.to)}`;
    if ("text" in details && typeof details.text === "string") return "scheduledAt" in details && typeof details.scheduledAt === "string" ? `${stamp(details.scheduledAt)} · ${details.text}` : details.text;
    if ("status" in details) return ({ pending: "En cours", completed: "Terminée", failed: "Échec", not_requested: "Non demandée" } as Record<string, string>)[String(details.status)] ?? "";
    return "";
  };
  const events = [
    ...messages.map((email) => ({ id: email.id, date: email.created_at, email, activity: null })),
    ...activities.filter((activity) => tab === "activity" || !["email_received", "email_sent"].includes(activity.kind)).map((activity) => ({ id: activity.id, date: activity.created_at, email: null, activity })),
  ].filter((event) => tab === "conversation" || event.activity).sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  async function mutate(action: () => Promise<unknown>, success: string) {
    setBusy(true);
    try { await action(); await refresh(); await thread.refetch(); toast.success(success); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Modification impossible"); }
    finally { setBusy(false); }
  }
  async function changeColumn(value: string) {
    const builtin = TICKET_STATUSES.find((status) => status === value);
    await mutate(() => updateStatus({ data: { id: ticket.id, status: builtin ?? "in_progress", columnId: builtin ? null : value } }), "Statut mis à jour");
  }
  async function sendReply() {
    if (!message.trim()) return;
    setSending(true);
    try { await reply({ data: { id: ticket.id, message, requestId: crypto.randomUUID() } }); setMessage(""); await thread.refetch(); await refresh(); toast.success("E-mail accepté par Mailgun"); setTimeout(() => endRef.current?.scrollIntoView({ block: "end" }), 0); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Envoi impossible"); }
    finally { setSending(false); }
  }
  async function saveActivity() {
    if (!activityText.trim() || (activityKind === "appointment" && !activityDate)) return;
    await mutate(async () => {
      await addActivity({ data: { id: ticket.id, kind: activityKind, text: activityText, ...(activityKind === "appointment" ? { scheduledAt: new Date(activityDate).toISOString() } : {}) } });
      setActivityText(""); setActivityDate("");
    }, "Activité enregistrée");
  }
  async function downloadOriginal() {
    try { const original = await getOriginal({ data: { id: ticket.id } }); saveText(original.raw_email ?? original.body_text ?? "", `${ticketReference(ticket)}.eml`); }
    catch { toast.error("Message original indisponible"); }
  }
  return <>
    <DialogHeader className="shrink-0 border-b px-5 py-4 text-left sm:px-6">
      <div className="flex flex-wrap items-center gap-2 pr-7 text-xs text-muted-foreground"><span className="font-bold">{ticketReference(ticket)}</span><span>· {pipeline?.name}</span>{ticket.archived_at && <span className="flex items-center gap-1"><Archive className="size-3" />Archivé le {stamp(ticket.archived_at)}</span>}</div>
      <DialogTitle className="break-words pr-6 text-xl leading-7 [overflow-wrap:anywhere]">{ticket.subject}</DialogTitle>
      <DialogDescription className="break-all text-xs">{ticket.sender_email || "Adresse client non détectée"} · Créé le {stamp(ticket.created_at)}</DialogDescription>
      <div className="flex flex-wrap items-center gap-3 pt-3">
        <label className="flex items-center gap-2 text-xs font-bold">Statut<select aria-label="Statut du ticket" disabled={busy || Boolean(ticket.archived_at)} value={ticket.column_id ?? ticket.status} onChange={(event) => void changeColumn(event.target.value)} className="h-9 max-w-52 rounded-lg border bg-card px-2 font-medium">{TICKET_STATUSES.map((status) => <option key={status} value={status}>{STATUS_LABELS[status]}</option>)}{columns.map((column) => <option key={column.id} value={column.id}>{column.name}</option>)}</select></label>
        <span className="text-xs text-muted-foreground">Priorité : {({ low: "Basse", normal: "Normale", high: "Haute", urgent: "Urgente" } as Record<string, string>)[ticket.priority] ?? ticket.priority}</span>
        {ticket.archived_at ? <Button variant="outline" size="sm" disabled={busy} onClick={() => void mutate(() => archive({ data: { id: ticket.id, archived: false } }), "Ticket restauré")}><Undo2 />Restaurer</Button> : <Button variant="outline" size="sm" disabled={busy || !canArchive(ticket.status)} title={!canArchive(ticket.status) ? "Validez le ticket avant de l’archiver" : "Archiver"} onClick={() => void mutate(() => archive({ data: { id: ticket.id, archived: true } }), "Ticket archivé")}><Archive />Archiver</Button>}
      </div>
    </DialogHeader>
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:grid md:grid-cols-[minmax(0,1fr)_280px] md:overflow-hidden">
      <div className="flex min-h-0 min-w-0 flex-col md:overflow-hidden">
        <div className="flex shrink-0 items-center gap-2 border-b px-4 py-2"><Button size="sm" variant={tab === "conversation" ? "secondary" : "ghost"} aria-pressed={tab === "conversation"} onClick={() => { setTab("conversation"); setVisibleCount(20); }}><Mail />Conversation ({messages.length})</Button><Button size="sm" variant={tab === "activity" ? "secondary" : "ghost"} aria-pressed={tab === "activity"} onClick={() => { setTab("activity"); setVisibleCount(20); }}><History />Activité</Button><Button size="icon" variant="ghost" aria-label="Dernière activité" onClick={() => endRef.current?.scrollIntoView({ block: "end", behavior: "instant" })} className="ml-auto shrink-0"><ArrowDown /></Button></div>
        <div aria-label="Fil du ticket" className="min-h-64 min-w-0 flex-1 space-y-4 overflow-y-auto p-4 md:min-h-0 sm:p-6">
          {thread.isPending && <p className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />Chargement des échanges…</p>}
          {thread.isError && <Button variant="outline" onClick={() => void thread.refetch()}><RefreshCw />Réessayer de charger les échanges</Button>}
          {events.length > visibleCount && <Button variant="outline" className="w-full" onClick={() => setVisibleCount((count) => count + 20)}>Afficher les activités précédentes ({events.length - visibleCount})</Button>}
          {events.slice(-visibleCount).map((event) => event.email ? <article key={event.id} className={`min-w-0 rounded-lg border p-4 ${event.email.direction === "outbound" ? "border-primary/30 bg-accent/40" : "bg-card"}`}>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2"><div className="min-w-0"><p className="flex items-center gap-2 text-xs font-bold"><Mail className="size-3 shrink-0" />{event.email.direction === "inbound" ? "Client · E-mail reçu" : "Équipe · E-mail accepté par Mailgun"}</p><p className="mt-1 break-all text-xs text-muted-foreground">{event.email.sender_email} → {event.email.recipient_email}</p></div><time dateTime={event.date} className="text-xs text-muted-foreground">{stamp(event.date)}</time></div>
            <EmailBody body={event.email.body_text} />
            <div className="mt-3 flex flex-wrap gap-2">{attachments.filter((file) => file.message_id === event.email?.id).map((file) => <AttachmentLink key={file.id} file={file} />)}</div>
          </article> : event.activity ? <div key={event.id} className="flex gap-3 border-l-2 border-border py-1 pl-4 text-xs"><History className="mt-0.5 size-3 shrink-0 text-muted-foreground" /><div className="min-w-0"><p className="font-bold">{labels[event.activity.kind] ?? event.activity.kind}</p>{activityDetail(event.activity.details) && <p className="mt-1 break-words text-muted-foreground">{activityDetail(event.activity.details)}</p>}<time dateTime={event.date} className="mt-1 block text-muted-foreground">{stamp(event.date)}</time></div></div> : null)}
          {!thread.isPending && !thread.isError && !events.length && <p className="text-sm text-muted-foreground">Aucune activité</p>}
          {tab === "conversation" && !messages.length && ticket.body_text && <article className="rounded-lg border bg-card p-4"><h3 className="mb-3 text-xs font-bold">Demande initiale</h3><EmailBody body={ticket.body_text} /></article>}
          <div ref={endRef} />
        </div>
        {tab === "conversation" && !ticket.archived_at && <form onSubmit={(event) => { event.preventDefault(); void sendReply(); }} className="shrink-0 border-t bg-card p-4"><label htmlFor={`reply-${ticket.id}`} className="mb-2 block text-xs font-bold">Répondre au client</label><Textarea id={`reply-${ticket.id}`} value={message} onChange={(event) => setMessage(event.target.value)} rows={3} maxLength={20000} disabled={sending} className="max-h-48 min-h-20 resize-y" /><div className="mt-2 flex flex-wrap items-center justify-between gap-2"><span className="break-all text-xs text-muted-foreground">De {pipeline?.email_alias} à {ticket.sender_email || "—"}</span><Button type="submit" size="sm" disabled={sending || !message.trim() || !ticket.sender_email}>{sending ? <LoaderCircle className="animate-spin" /> : <Send />}Envoyer</Button></div></form>}
      </div>
      <aside className="min-w-0 space-y-6 border-t bg-muted/20 p-5 md:overflow-y-auto md:border-l md:border-t-0">
        <EntityTools key={ticket.id} entity={{ app: "maillyticket", id: ticket.id, title: ticket.subject }} />
        <section><h3 className="mb-3 flex items-center gap-2 text-sm font-bold"><UserRound className="size-4 text-primary" />Client</h3><dl className="space-y-3 text-xs">{[["Nom", client?.full_name || detected.full_name], ["E-mail", client?.email || ticket.sender_email], ["Téléphone", client?.phone || detected.phone], ["Entreprise", client?.company || detected.company], ["Adresse", client?.address || detected.address]].map(([label, value]) => <div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="mt-1 break-words font-medium [overflow-wrap:anywhere]">{value || "Non renseigné"}</dd></div>)}</dl></section>
        <section className="border-t pt-5"><div className="flex items-center justify-between gap-2"><h3 className="flex items-center gap-2 text-sm font-bold"><Bot className="size-4 text-primary" />Analyse IA</h3><Button size="icon" variant="ghost" disabled={busy} aria-label="Relancer l’analyse" onClick={() => void mutate(async () => { const result = await analyze({ data: { id: ticket.id } }); if (result.status === "failed") throw new Error("Analyse indisponible ; le ticket est conservé"); }, "Analyse terminée")}><RefreshCw className={busy ? "animate-spin" : ""} /></Button></div><p className="mt-3 break-words text-xs leading-5">{ticket.ai_summary || detected.summary || "Aucune analyse disponible"}</p><p className="mt-3 text-xs text-muted-foreground">{activityDetail({ status: ticket.ai_status })}</p></section>
        <section className="border-t pt-5"><h3 className="mb-3 flex items-center gap-2 text-sm font-bold"><Bot className="size-4 text-primary" />Copilote IA</h3>
          <p className="text-xs font-bold">Informations manquantes</p>
          {ticket.ai_missing_info ? <ul className="mt-1 list-disc space-y-1 pl-4 text-xs">{ticket.ai_missing_info.split("\n").filter(Boolean).map((item) => <li key={item} className="break-words">{item}</li>)}</ul> : <p className="mt-1 text-xs text-muted-foreground">Aucune information manquante détectée</p>}
          <p className="mt-3 text-xs font-bold">Réponse suggérée</p>
          {ticket.ai_suggested_response ? <><p className="mt-1 whitespace-pre-wrap break-words rounded-lg border bg-card p-2 text-xs leading-5">{ticket.ai_suggested_response}</p>{!ticket.archived_at && <Button size="sm" variant="outline" className="mt-2" onClick={() => { setTab("conversation"); setMessage(ticket.ai_suggested_response ?? ""); }}>Insérer dans la réponse</Button>}</> : <p className="mt-1 text-xs text-muted-foreground">Aucune suggestion</p>}
        </section>
        {!ticket.archived_at && <section className="border-t pt-5"><h3 className="mb-3 flex items-center gap-2 text-sm font-bold"><NotebookPen className="size-4 text-primary" />Ajouter une activité</h3>
          <form onSubmit={(event) => { event.preventDefault(); void saveActivity(); }} className="space-y-2">
            <div className="flex gap-1">{([["note", "Note", NotebookPen], ["call", "Appel", Phone], ["appointment", "RDV", CalendarClock]] as const).map(([kind, label, Icon]) => <Button key={kind} type="button" size="sm" variant={activityKind === kind ? "secondary" : "ghost"} aria-pressed={activityKind === kind} onClick={() => setActivityKind(kind)}><Icon />{label}</Button>)}</div>
            {activityKind === "appointment" && <input type="datetime-local" aria-label="Date et heure du rendez-vous" required value={activityDate} onChange={(event) => setActivityDate(event.target.value)} className="h-9 w-full rounded-lg border bg-card px-2 text-xs" />}
            <Textarea aria-label="Détail de l’activité" value={activityText} onChange={(event) => setActivityText(event.target.value)} rows={3} maxLength={10000} className="text-xs" />
            <Button type="submit" size="sm" disabled={busy || !activityText.trim() || (activityKind === "appointment" && !activityDate)}>Enregistrer</Button>
          </form>
        </section>}
        <section className="border-t pt-5"><h3 className="mb-3 flex items-center gap-2 text-sm font-bold"><Paperclip className="size-4 text-primary" />Pièces jointes ({attachments.length})</h3><div className="flex flex-col gap-2">{attachments.map((file) => <AttachmentLink key={file.id} file={file} />)}{!attachments.length && <p className="text-xs text-muted-foreground">Aucune pièce jointe</p>}<Button variant="ghost" size="sm" onClick={() => void downloadOriginal()} className="justify-start"><Download />E-mail initial (.eml)</Button></div></section>
        <section className="border-t pt-5"><h3 className="text-sm font-bold">Pipeline</h3><p className="mt-2 text-xs">{pipeline?.name}</p><p className="mt-1 break-all text-xs text-muted-foreground">{pipeline?.email_alias}</p></section>
      </aside>
    </div>
  </>;
}
