import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, FileBarChart, Home, Inbox, LogOut, Menu, Search, Settings, Ticket, Users, Workflow, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { ticketReference } from "@/maillyticket/lib/ticket-types";
import { cn } from "@/lib/utils";
import { useWorkspace } from "./workspace-provider";

const navigation = [
  { to: "/maillyticket/dashboard", label: "Tableau de bord", icon: Home },
  { to: "/maillyticket/tickets", label: "Tickets et archives", icon: Ticket },
  { to: "/maillyticket/pipelines", label: "Pipelines", icon: Workflow },
  { to: "/maillyticket/inboxes", label: "Boîtes de réception", icon: Inbox },
  { to: "/maillyticket/clients", label: "Clients", icon: Users },
  { to: "/maillyticket/reports", label: "Rapports", icon: FileBarChart },
  { to: "/maillyticket/automations", label: "Automatisations", icon: Zap },
  { to: "/maillyticket/settings", label: "Paramètres", icon: Settings },
] as const;

export function AppShell() {
  const { data, search, setSearch } = useWorkspace();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const focusSearch = useRef(false);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); focusSearch.current = true; setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  useEffect(() => {
    if (open && focusSearch.current) { searchRef.current?.focus(); focusSearch.current = false; }
  }, [open]);
  const displayName = [data.profile?.first_name, data.profile?.last_name].filter(Boolean).join(" ") || data.email.split("@")[0] || "Mon compte";
  const initials = displayName.slice(0, 2).toUpperCase();
  const recent = data.tickets.filter((ticket) => !ticket.archived_at && ticket.status === "new");
  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) { toast.error("Impossible de se déconnecter"); return; }
    await navigate({ to: "/auth" });
  }
  function close() { setOpen(false); setUserOpen(false); setNotificationsOpen(false); }
  return <div className="min-h-screen bg-background text-foreground">
    <div aria-hidden="true" className="fixed inset-y-0 left-0 z-40 hidden w-2 md:block" onMouseEnter={() => setOpen(true)} />
    <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen(true)} className="fixed left-3 top-3 z-40 bg-card shadow-mlt-card md:sr-only md:focus:not-sr-only"><Menu /></Button>
    {open && <>
      <div className="fixed inset-0 z-40 bg-foreground/25 md:hidden" onClick={close} aria-hidden="true" />
      <aside aria-label="Menu latéral" className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[90vw] flex-col overflow-y-auto border-r bg-sidebar p-4 shadow-mlt-float animate-in slide-in-from-left duration-200 motion-reduce:animate-none" onMouseLeave={(event) => { if (window.matchMedia('(hover: hover)').matches && !event.currentTarget.contains(document.activeElement)) close(); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) close(); }}>
        <div className="mb-4 flex items-center gap-2">
          <Button variant="ghost" className="h-auto min-w-0 flex-1 justify-start gap-2 px-1" aria-label="Menu du compte" onClick={() => { setUserOpen(!userOpen); setNotificationsOpen(false); }}><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mlt-gradient-promo text-xs font-bold">{initials}</span><span className="min-w-0 flex-1 text-left"><span className="block truncate text-sm font-bold">{displayName}</span><span className="block truncate text-xs text-muted-foreground">{data.profile?.job_title || "Support"}</span></span><ChevronDown className="size-3 shrink-0" /></Button>
          <Button variant="ghost" size="icon" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => { setNotificationsOpen(!notificationsOpen); setUserOpen(false); }} className="relative shrink-0"><Bell className="size-4" />{recent.length > 0 && <span className="absolute right-1 top-1 size-2 rounded-full bg-destructive" />}</Button>
          <Button variant="ghost" size="icon" aria-label="Fermer le menu" onClick={close} className="size-7 shrink-0"><X className="size-4" /></Button>
        </div>
        {userOpen && <div className="mb-4 border-y py-3"><p className="break-all text-xs text-muted-foreground">{data.email}</p><Button variant="ghost" asChild className="mt-2 w-full justify-start"><Link to="/maillyticket/settings" onClick={close}><Settings />Paramètres</Link></Button><Button variant="ghost" onClick={() => void logout()} className="w-full justify-start text-destructive"><LogOut />Se déconnecter</Button></div>}
        {notificationsOpen && <section className="mb-4 max-h-72 overflow-y-auto border-y py-3"><h2 className="mb-2 text-sm font-bold">Nouveaux tickets · {recent.length}</h2>{recent.slice(0, 20).map((ticket) => <Link key={ticket.id} to="/maillyticket/tickets" onClick={close} className="block rounded-lg p-2 hover:bg-sidebar-accent"><p className="truncate text-xs font-bold">{ticket.subject}</p><p className="text-xs text-muted-foreground">{ticketReference(ticket)}</p></Link>)}{!recent.length && <p className="text-xs text-muted-foreground">Aucune nouvelle notification</p>}</section>}
        <div className="relative mb-6"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Rechercher" placeholder="Rechercher…" className="bg-card pl-9" /></div>
        <nav aria-label="Navigation principale" className="space-y-2">{navigation.map((item) => <Button asChild variant="ghost" key={item.to} className={cn("h-11 w-full justify-start rounded-lg text-xs font-bold", location.pathname === item.to && "bg-sidebar-accent text-sidebar-accent-foreground")}><Link to={item.to} onClick={close}><item.icon className="size-4" />{item.label}</Link></Button>)}</nav>
      </aside>
    </>}
    <main className="mx-auto min-w-0 p-4 pt-16 sm:p-6 sm:pt-16 md:pt-6"><Outlet /></main>
  </div>;
}
