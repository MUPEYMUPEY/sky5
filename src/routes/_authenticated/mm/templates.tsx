import { importedRouteHead } from "@/lib/imported-route-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { automationTemplates, appLabels, type AutomationTemplate } from "@/lib/mm-templates";
import {
  fetchTemplateResources,
  verifyTemplate,
  activateTemplate,
} from "@/lib/mm-templates.functions";
import { TemplatePersonalizationFields } from "@/components/TemplatePersonalizationFields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_authenticated/mm/templates")({
  head: () => importedRouteHead({}, "mm · templates"),
  component: TemplatesPage,
});

const CATEGORIES = ["Toutes", ...Array.from(new Set(automationTemplates.map((t) => t.category)))];

function TemplatesPage() {
  const [cat, setCat] = useState("Toutes");
  const [open, setOpen] = useState<AutomationTemplate | null>(null);
  const list =
    cat === "Toutes" ? automationTemplates : automationTemplates.filter((t) => t.category === cat);
  return (
    <div className="p-4 md:p-8 space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-semibold">Bibliothèque Mackenzy</h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Vos automatisations, vos messages et votre mode d’envoi.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {CATEGORIES.map((c) => (
            <Button
              key={c}
              variant={cat === c ? "default" : "outline"}
              size="sm"
              onClick={() => setCat(c)}
            >
              {c}
            </Button>
          ))}
        </div>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <article key={t.id} className="bento-card rounded-2xl p-5 flex flex-col gap-3">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {t.category} · {t.frequency}
            </div>
            <h2 className="font-display font-semibold">{t.title}</h2>
            <p className="text-sm text-muted-foreground flex-1">{t.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {t.apps.map((a) => (
                <span
                  key={a}
                  className="rounded-md bg-secondary border border-border px-2 py-0.5 text-[11px]"
                >
                  {appLabels[a] ?? a}
                </span>
              ))}
              <span className="rounded-md px-2 py-0.5 text-[11px] border border-foreground/20">
                {t.google ? "Google requis" : "100% interne"}
              </span>
            </div>
            <Button onClick={() => setOpen(t)} className="mt-1">
              Configurer & Activer
            </Button>
          </article>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="mm-theme max-w-2xl max-h-[90vh] overflow-y-auto">
          {open && <InstallForm key={open.id} t={open} onDone={() => setOpen(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function InstallForm({ t, onDone }: { t: AutomationTemplate; onDone: () => void }) {
  const qc = useQueryClient();
  const getRes = useServerFn(fetchTemplateResources),
    verify = useServerFn(verifyTemplate),
    activate = useServerFn(activateTemplate);
  const needsRes = t.fields.some((f) => ["folder", "project", "channel"].includes(f.kind));
  const res = useQuery({
    queryKey: ["mm-template-resources"],
    queryFn: () => getRes(),
    enabled: needsRes,
  });
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries([...t.fields, ...(t.personalization ?? [])].map((f) => [f.key, f.value])),
  );
  const [installationId] = useState(() => crypto.randomUUID());
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Paris";
  const mut = useMutation({
    mutationFn: async () => {
      const data = { templateId: t.id, installationId, timezone, values };
      await verify({ data });
      return activate({ data });
    },
    onSuccess: (r) => {
      qc.invalidateQueries({ queryKey: ["automations"] });
      toast.success("Automatisation activée", {
        action: { label: "Voir", onClick: () => window.location.assign(`/mm/automations/${r.id}`) },
      });
      onDone();
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Activation impossible."),
  });
  const opts = (kind: string) =>
    (kind === "folder"
      ? res.data?.folders
      : kind === "project"
        ? res.data?.projects
        : res.data?.channels) ?? [];
  const input = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        mut.mutate();
      }}
    >
      <DialogHeader>
        <DialogTitle>{t.title}</DialogTitle>
        <DialogDescription>{t.description}</DialogDescription>
      </DialogHeader>
      <ol className="list-decimal pl-5 text-xs text-muted-foreground space-y-1">
        {t.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {t.fields.map((f) => (
        <label key={f.key} className="block space-y-1 text-sm">
          <span>{f.label}</span>
          {["folder", "project", "channel"].includes(f.kind) ? (
            <select
              required
              className={input}
              value={values[f.key] ?? ""}
              onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
            >
              <option value="">{res.isLoading ? "Chargement…" : "Sélectionner…"}</option>
              {opts(f.kind).map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          ) : (
            <Input
              required
              type={f.kind === "number" ? "number" : f.kind === "time" ? "time" : "text"}
              min={f.min}
              max={f.max}
              value={values[f.key] ?? ""}
              onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
            />
          )}
        </label>
      ))}
      <TemplatePersonalizationFields
        fields={t.personalization ?? []}
        values={values}
        onChange={(key, value) => setValues((p) => ({ ...p, [key]: value }))}
      />
      {values["email_mode"] === "direct" && (
        <p role="status" className="text-sm text-destructive">
          Vous autorisez l’envoi réel aux clients, sans relecture. Les données incomplètes restent
          en brouillon.
        </p>
      )}
      <p className="text-[11px] text-muted-foreground">Fuseau horaire : {timezone}</p>
      <div className="flex justify-end gap-2">
        <Link
          to="/mm/automations"
          className="press rounded-xl border border-foreground/10 px-4 py-2 text-sm"
        >
          Mes automatisations
        </Link>
        <Button type="submit" disabled={mut.isPending}>
          {mut.isPending ? "Vérification…" : "Activer"}
        </Button>
      </div>
    </form>
  );
}
