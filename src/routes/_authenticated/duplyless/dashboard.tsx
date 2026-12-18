import { appRecordCreated } from "@/skyflow/lib/events.functions";
import { Button } from "@/duplyless/components/ui/button";
import { dpl } from "@/duplyless/lib/db";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Copy, FolderOpen, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/duplyless/dashboard")({
  head: () => ({
    meta: [
      { title: "Mes projets — DUPLYLESS" },
      { name: "description", content: "Vos projets de clonage et d'édition de sites." },
      { property: "og:title", content: "Mes projets — DUPLYLESS" },
      { property: "og:description", content: "Vos projets de clonage et d'édition de sites." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProjectsHub,
});

const KEY = ["duplyless-projects"];

function ProjectsHub() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const projects = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const { data, error } = await dpl().from("dpl_projects").select("*").order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const create = useMutation({
    mutationFn: async () => {
      const { data, error } = await dpl()
        .from("dpl_projects")
        .insert({ name: name.trim() || "Nouveau projet", target_url: url.trim(), user_id: user.id })
        .select("id")
        .single();
      if (error) throw error;
      void appRecordCreated({ data: { event: 'duplyless:project_created', id: data.id } }).catch(() => null);
      return data.id;
    },
    onSuccess: async (id) => {
      await qc.invalidateQueries({ queryKey: KEY });
      await navigate({ to: "/duplyless/project/$id", params: { id } });
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await dpl().from("dpl_projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });

  const rename = useMutation({
    mutationFn: async ({ id, n }: { id: string; n: string }) => {
      const { error } = await dpl().from("dpl_projects").update({ name: n }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });

  const duplicate = useMutation({
    mutationFn: async (p: { name: string; target_url: string; description: string | null }) => {
      const { error } = await dpl().from("dpl_projects").insert({ name: `${p.name} (copie)`, target_url: p.target_url, description: p.description, user_id: user.id });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });

  const input = "w-full rounded-lg border border-border bg-input/40 px-3 py-2.5 text-sm text-foreground outline-hidden focus:border-primary";
  const list = projects.data ?? [];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <span className="text-lg font-bold tracking-tight">DUPLYLESS</span>
        <div className="flex min-w-0 items-center gap-3 text-sm text-muted-foreground">
          <span className="truncate">{user.email}</span>
          <Button asChild className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-3 py-1.5 hover:text-foreground">
            <Link to="/dashboard"><LogOut className="h-4 w-4" /> Laboratoire</Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Mes projets</h1>
            <p className="text-sm text-muted-foreground">Clonez un site, puis modifiez-le avec l'IA.</p>
          </div>
          <Button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110">
            <Plus className="h-4 w-4" /> Nouveau projet
          </Button>
        </div>

        {creating && (
          <form
            onSubmit={(e) => { e.preventDefault(); create.mutate(); }}
            className="mb-8 grid gap-3 rounded-xl border border-border bg-card p-5 sm:grid-cols-[1fr_2fr_auto]"
          >
            <input className={input} placeholder="Nom du projet" value={name} onChange={(e) => setName(e.target.value)} />
            <input className={input} placeholder="URL du site cible (facultatif)" value={url} onChange={(e) => setUrl(e.target.value)} />
            <Button disabled={create.isPending} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
              {create.isPending ? "Création…" : "Créer"}
            </Button>
            {create.error && <p className="text-sm text-destructive sm:col-span-3">{create.error.message}</p>}
          </form>
        )}

        {projects.isLoading ? (
          <p className="text-sm text-muted-foreground">Chargement…</p>
        ) : projects.error ? (
          <p className="text-sm text-destructive">{projects.error.message}</p>
        ) : list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-16 text-center">
            <FolderOpen className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 font-semibold">Aucun projet pour l'instant</p>
            <p className="mt-1 text-sm text-muted-foreground">Créez votre premier projet pour analyser un site.</p>
            <Button onClick={() => setCreating(true)} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
              <Plus className="h-4 w-4" /> Nouveau projet
            </Button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.id} className="rounded-xl border border-border bg-card p-5">
                <Link to="/duplyless/project/$id" params={{ id: p.id }} className="block min-w-0">
                  <p className="truncate font-semibold hover:text-primary">{p.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{p.target_url || "Aucune URL"}</p>
                </Link>
                <div className="mt-4 flex gap-2 text-muted-foreground">
                  <Button title="Renommer" onClick={() => { const n = prompt("Nouveau nom", p.name); if (n?.trim()) rename.mutate({ id: p.id, n: n.trim() }); }} className="rounded p-1.5 hover:text-foreground"><Pencil className="h-4 w-4" /></Button>
                  <Button title="Dupliquer" onClick={() => duplicate.mutate(p)} className="rounded p-1.5 hover:text-foreground"><Copy className="h-4 w-4" /></Button>
                  <Button title="Supprimer" onClick={() => { if (confirm(`Supprimer « ${p.name} » ?`)) remove.mutate(p.id); }} className="rounded p-1.5 hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
