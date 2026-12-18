import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Heart, LoaderCircle, RefreshCw } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getWorkspaceData } from "@/maillyticket/lib/tickets.functions";
import type { WorkspaceData } from "@/maillyticket/lib/ticket-types";

type WorkspaceContextValue = {
  data: WorkspaceData;
  search: string;
  setSearch: (value: string) => void;
  selectedPipelineId: string | null;
  setSelectedPipelineId: (value: string | null) => void;
  refresh: () => Promise<unknown>;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const fetchWorkspace = useServerFn(getWorkspaceData);
  const [search, setSearch] = useState("");
  const [selectedPipelineId, setSelectedPipelineId] = useState<string | null>(null);
  const query = useQuery({ queryKey: ["workspace"], queryFn: fetchWorkspace });
  const userId = query.data?.userId;

  useEffect(() => {
    if (!userId) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const invalidate = () => {
      clearTimeout(timer);
      timer = setTimeout(() => void queryClient.invalidateQueries({ queryKey: ["workspace"] }), 140);
    };
    const channels = (["pipelines", "clients", "tickets"] as const).map((table) =>
      supabase
        .channel(`workspace-${table}-${userId}-${Math.random().toString(36).slice(2)}`)
        .on("postgres_changes", { event: "*", schema: "public", table, filter: `user_id=eq.${userId}` }, invalidate)
        .subscribe(),
    );
    return () => {
      clearTimeout(timer);
      channels.forEach((channel) => void supabase.removeChannel(channel));
    };
  }, [queryClient, userId]);

  useEffect(() => {
    if (!query.data?.pipelines.length) { setSelectedPipelineId(null); return; }
    if (!selectedPipelineId || !query.data.pipelines.some((pipeline) => pipeline.id === selectedPipelineId)) {
      setSelectedPipelineId(query.data.pipelines[0]?.id ?? null);
    }
  }, [query.data, selectedPipelineId]);

  const value = useMemo<WorkspaceContextValue | null>(() => query.data ? {
    data: query.data,
    search,
    setSearch,
    selectedPipelineId,
    setSelectedPipelineId,
    refresh: query.refetch,
  } : null, [query.data, query.refetch, search, selectedPipelineId]);

  if (query.isLoading) return <div className="flex min-h-screen items-center justify-center bg-background"><div className="flex flex-col items-center gap-4"><div className="flex size-12 items-center justify-center rounded-2xl bg-mlt-gradient-logo text-primary-foreground"><Heart className="size-5 fill-current" /></div><LoaderCircle className="size-5 animate-spin text-primary" /><p className="text-sm font-bold text-muted-foreground">Chargement de votre espace…</p></div></div>;
  if (query.isError || !value) return <div className="flex min-h-screen items-center justify-center bg-background p-5"><div className="mlt-glass-card max-w-sm rounded-2xl p-7 text-center"><h1 className="text-lg font-black">Votre espace n’a pas pu se charger</h1><p className="mt-2 text-sm text-muted-foreground">Vérifiez votre connexion puis réessayez.</p><Button onClick={() => void query.refetch()} className="mt-5 rounded-xl bg-mlt-gradient-brand text-primary-foreground"><RefreshCw />Réessayer</Button></div></div>;

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace doit être utilisé dans WorkspaceProvider");
  return context;
}
