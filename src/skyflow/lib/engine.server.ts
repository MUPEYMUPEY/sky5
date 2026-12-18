import type { SupabaseClient } from "@supabase/supabase-js";
import type { Json, SfScenario, SfStep } from "@/skyflow/types";
import { sf } from "./db";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Db = SupabaseClient<any, "public", any>;
const MAX_STEPS = 60;

function lookup(scope: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Record<string, unknown>)[k] : undefined), scope);
}
export function render(template: string, scope: Record<string, unknown>): string {
  return template.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, p: string) => {
    const v = lookup(scope, p);
    return v === undefined || v === null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  });
}
export function compare(left: string, op: string, right: string): boolean {
  const a = Number(left), b = Number(right);
  switch (op) {
    case "différent": return left !== right;
    case "contient": return left.toLowerCase().includes(right.toLowerCase());
    case "supérieur": return a > b;
    case "inférieur": return a < b;
    case "non vide": return left.trim() !== "";
    default: return left === right;
  }
}
function isPrivateHost(host: string) {
  return /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.|\[?::1)/i.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host);
}

/** Records the key; returns true when it was already seen for this scenario. */
export async function checkDedup(db: Db, scenarioId: string, userId: string, key: string): Promise<boolean> {
  const k = key.trim().slice(0, 1000);
  if (!k) throw new Error("Clé anti-doublon vide.");
  const { error } = await sf(db).from("sf_dedup_keys").insert({ scenario_id: scenarioId, user_id: userId, dedup_key: k });
  if (!error) return false;
  if (error.code === "23505") return true;
  throw new Error(error.message);
}
/** Modules that stop their branch when output.passed is false. */
export const isGate = (m: string) => m === "logic.filter" || m === "logic.dedup";

async function runModule(id: string, cfg: Record<string, string>, db: Db, userId: string, scenarioId: string): Promise<unknown> {
  if (id.startsWith("ia.")) {
    const { resolveAppAiModel } = await import("@/lib/ai-models.server");
    const { runAiModule } = await import("./ai.server");
    return runAiModule(id, cfg, await resolveAppAiModel(db, userId, "skyflow"));
  }
  switch (id) {
    case "logic.dedup": {
      const dup = await checkDedup(db, scenarioId, userId, cfg["key"] ?? "");
      return { is_duplicate: dup, passed: !dup };
    }
    case "logic.filter": return { passed: compare(cfg["left"] ?? "", cfg["op"] ?? "égal", cfg["right"] ?? "") };
    case "logic.set": {
      const out: Record<string, string> = {};
      for (const line of (cfg["pairs"] ?? "").split("\n")) {
        const i = line.indexOf("=");
        if (i > 0) out[line.slice(0, i).trim()] = line.slice(i + 1).trim();
      }
      return out;
    }
    case "skytask.create_task": {
      if (!cfg["title"]) throw new Error("Titre de tâche manquant.");
      const { data, error } = await db.from("skytask_tasks").insert({ user_id: userId, title: cfg["title"].slice(0, 200), description: cfg["description"] || null, priority: ["low", "medium", "high"].includes(cfg["priority"] ?? "") ? cfg["priority"] : "medium" }).select("id,title").single();
      if (error) throw new Error(error.message);
      return data;
    }
    case "bizcontacts.create_contact": {
      const { data, error } = await db.from("biz_contacts").insert({ user_id: userId, first_name: cfg["first_name"] ?? "", last_name: cfg["last_name"] ?? "", email: cfg["email"] ?? "", phone: cfg["phone"] ?? "", company: cfg["company"] ?? "" }).select("id,email").single();
      if (error) throw new Error(error.message);
      return data;
    }
    case "skylynk.create_link": {
      const url = cfg["url"] ?? "";
      if (!/^https?:\/\//.test(url)) throw new Error("URL invalide.");
      const { data, error } = await db.from("sl_links").insert({ user_id: userId, original_url: url, title: cfg["title"] || url }).select("id,code").single();
      if (error) throw new Error(error.message);
      return data;
    }
    case "http.request": {
      const url = new URL(cfg["url"] ?? "");
      if (url.protocol !== "https:" || isPrivateHost(url.hostname)) throw new Error("Seules les URL https publiques sont autorisées.");
      const method = cfg["method"] || "POST";
      const res = await fetch(url, { method, headers: { "content-type": "application/json" }, ...(method !== "GET" && cfg["body"] ? { body: cfg["body"] } : {}), signal: AbortSignal.timeout(15000) });
      const text = (await res.text()).slice(0, 20000);
      let body: unknown = text;
      try { body = JSON.parse(text); } catch { /* texte brut */ }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { status: res.status, body };
    }
    default: {
      const { parseLabModuleId, coerceLabInput } = await import("./lab-catalog.server");
      const ref = parseLabModuleId(id);
      if (!ref) throw new Error(`Module inconnu : ${id}`);
      const input = await coerceLabInput(ref.app, ref.action, cfg);
      if (!input) throw new Error(`Action inconnue : ${ref.app} / ${ref.action}`);
      const { runAppAction } = await import("@/lib/assistant-apps.server");
      const out = await runAppAction({ db, userId }, ref.app, ref.action, input);
      if (out && typeof out === "object" && "error" in out && typeof (out as { error: unknown }).error === "string") throw new Error((out as { error: string }).error);
      return out ?? null;
    }
  }
}

/** Runs a scenario graph from its trigger, breadth-first. db must be scoped to userId (RLS client) or admin with explicit user_id writes. */
export async function runScenario(db: Db, scenario: SfScenario, triggerType: string, payload: unknown) {
  const started = Date.now();
  const { data: run } = await sf(db).from("sf_runs").insert({ scenario_id: scenario.id, user_id: scenario.user_id, trigger_type: triggerType, status: "running" }).select("id").single();
  const nodes = scenario.nodes ?? [];
  const trigger = nodes.find((n) => n.data.module.startsWith("trigger."));
  const steps: SfStep[] = [];
  const scope: Record<string, unknown> = {};
  let failure: string | null = null;
  if (!trigger) failure = "Le scénario n'a pas de déclencheur.";
  else {
    const trigOut = { body: (payload ?? null) as Json, now: new Date().toISOString() };
    scope["trigger"] = trigOut; scope[trigger.id] = trigOut;
    steps.push({ nodeId: trigger.id, module: trigger.data.module, status: "succeeded", output: trigOut, ms: 0 });
    const queue = scenario.edges.filter((e) => e.source === trigger.id).map((e) => e.target);
    const seen = new Set([trigger.id]);
    while (queue.length && steps.length < MAX_STEPS && !failure) {
      const id = queue.shift() as string;
      if (seen.has(id)) continue;
      seen.add(id);
      const node = nodes.find((n) => n.id === id);
      if (!node) continue;
      const cfg = Object.fromEntries(Object.entries(node.data.config ?? {}).map(([k, v]) => [k, render(String(v), scope)]));
      const t = Date.now();
      try {
        const out = await runModule(node.data.module, cfg, db, scenario.user_id, scenario.id);
        scope[node.id] = out;
        const stopped = isGate(node.data.module) && !(out as { passed: boolean }).passed;
        steps.push({ nodeId: id, module: node.data.module, status: stopped ? "skipped" : "succeeded", input: cfg, output: out as Json, ms: Date.now() - t });
        if (stopped) continue;
        for (const e of scenario.edges) if (e.source === id) queue.push(e.target);
      } catch (error) {
        failure = error instanceof Error ? error.message : "Erreur inconnue";
        steps.push({ nodeId: id, module: node.data.module, status: "failed", input: cfg, error: failure, ms: Date.now() - t });
      }
    }
  }
  const status = failure ? "failed" : "succeeded";
  const finished = new Date().toISOString();
  if (run) {
    const { data: completed, error: completionError } = await sf(db).from("sf_runs").update({ status, steps, error_message: failure, finished_at: finished, duration_ms: Date.now() - started }).eq("id", run.id).eq("user_id", scenario.user_id).select("id").maybeSingle();
    if (!completionError && completed && status === "succeeded" && triggerType !== "event") void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(db, scenario.user_id, 'skyflow:run_completed', completed.id)).catch(() => null);
  }
  const interval = Math.max(5, Number(scenario.trigger_config?.["interval"] ?? 60) || 60);
  await sf(db).from("sf_scenarios").update({
    last_run_at: finished, last_run_status: status,
    ...(triggerType === "schedule" ? { next_run_at: new Date(Date.now() + interval * 60000).toISOString() } : { run_count: (scenario.run_count ?? 0) + 1 }),
  }).eq("id", scenario.id);
  return { runId: run?.id ?? null, status, steps, error: failure };
}
