import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Building2, Cloud, FileSignature, FileText, Folder, ListTodo, Ticket, Users, type LucideIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { labTargets } from "@/lib/lab-entities";
import { searchLabGlobal } from "@/lib/lab.functions";

const icons: Record<string, LucideIcon> = { bizcontacts: Users, skysygn: FileSignature, maillyticket: Ticket, duplyless: Folder, smartteams: Building2, skytask: ListTodo, skycloud: Cloud };
export function appName(app: string) { return labTargets.find(target => target.app === app)?.name ?? app; }
export function AppIcon({ app }: { app: string }) { const Icon = icons[app] ?? FileText; return <Icon className="size-4 shrink-0" />; }
export function labError(error: unknown) { return error instanceof Error ? error.message : "Opération impossible. Réessayez."; }

// Les caches sont isolés par compte ; aucune lecture métier sans session.
export function useLabAccount() {
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => { if (active) setUserId(data.session?.user.id ?? null); });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => { if (active) setUserId(session?.user.id ?? null); });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);
  return userId;
}
export function useEntitySearch(query: string, enabled: boolean, app?: string) {
  const userId = useLabAccount();
  const search = useServerFn(searchLabGlobal);
  const [debounced, setDebounced] = useState("");
  useEffect(() => { const timer = setTimeout(() => setDebounced(query.trim().slice(0, 120)), 250); return () => clearTimeout(timer); }, [query]);
  const result = useQuery({ queryKey: ["lab-search", userId, app ?? "all", debounced], queryFn: () => search({ data: { query: debounced, ...(app ? { app } : {}) } }), enabled: Boolean(userId && enabled && debounced.length >= 2 && debounced === query.trim().slice(0, 120)), staleTime: 15000, retry: false });
  return { ...result, userId, waiting: debounced !== query.trim().slice(0, 120) };
}
