import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { sf } from "./db";
import type { SfScenario } from "@/skyflow/types";

const idInput = z.object({ id: z.string().uuid() }).strict();
const nodeSchema = z.object({ id: z.string().max(64), type: z.string().max(32).optional(), position: z.object({ x: z.number(), y: z.number() }), data: z.object({ module: z.string().max(64), config: z.record(z.string(), z.string().max(20000)) }) });
const edgeSchema = z.object({ id: z.string().max(140), source: z.string().max(64), target: z.string().max(64) });

export const listScenarios = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await sf(context.supabase).from("sf_scenarios").select("id,name,description,is_active,trigger_type,last_run_at,last_run_status,run_count,updated_at").order("updated_at", { ascending: false }).limit(200);
    if (error) throw new Error("Impossible de charger vos scénarios. Vérifiez que le script SQL SKY FLOW est appliqué.");
    return data;
  });

export const getScenario = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => idInput.parse(d))
  .handler(async ({ data, context }) => {
    const db = sf(context.supabase);
    const { data: s, error } = await db.from("sf_scenarios").select("*").eq("id", data.id).maybeSingle();
    if (error || !s) throw new Error("Scénario introuvable.");
    const { data: hook } = await db.from("sf_webhooks").select("token").eq("scenario_id", data.id).eq("is_active", true).maybeSingle();
    const { data: runs } = await db.from("sf_runs").select("id,status,trigger_type,started_at,duration_ms,error_message,steps").eq("scenario_id", data.id).order("created_at", { ascending: false }).limit(20);
    return { scenario: s as SfScenario, webhookToken: hook?.token ?? null, runs: runs ?? [] };
  });

export const createScenario = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ name: z.string().trim().min(1).max(120) }).strict().parse(d))
  .handler(async ({ data, context }) => {
    const nodes = [{ id: "trigger", type: "module", position: { x: 0, y: 0 }, data: { module: "trigger.manual", config: {} } }];
    const { data: s, error } = await sf(context.supabase).from("sf_scenarios").insert({ user_id: context.userId, name: data.name, nodes }).select("id").single();
    if (error || !s) throw new Error("Le scénario n'a pas pu être créé.");
    void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, context.userId, 'skyflow:scenario_created', s.id)).catch(() => null);
    return { id: s.id };
  });

export const saveScenario = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), name: z.string().trim().min(1).max(120), is_active: z.boolean(), trigger_type: z.enum(["manual", "schedule", "webhook", "event"]), trigger_config: z.record(z.string(), z.string().max(200)), nodes: z.array(nodeSchema).max(200), edges: z.array(edgeSchema).max(400), viewport: z.object({ x: z.number(), y: z.number(), zoom: z.number() }) }).strict().parse(d))
  .handler(async ({ data, context }) => {
    const db = sf(context.supabase);
    const { id, ...patch } = data;
    const { data: saved, error } = await db.from("sf_scenarios").update({ ...patch, next_run_at: patch.trigger_type === "schedule" && patch.is_active ? new Date().toISOString() : null }).eq("id", id).eq("user_id", context.userId).select("id").maybeSingle();
    if (error || !saved) throw new Error("Enregistrement impossible.");
    void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, context.userId, 'skyflow:scenario_updated', saved.id)).catch(() => null);
    let webhookToken: string | null = null;
    if (patch.trigger_type === "webhook") {
      const { data: hook } = await db.from("sf_webhooks").select("token").eq("scenario_id", id).maybeSingle();
      webhookToken = hook?.token ?? null;
      if (!webhookToken) {
        const { data: created, error: hookError } = await db.from("sf_webhooks").insert({ scenario_id: id, user_id: context.userId }).select("token").single();
        if (hookError || !created) throw new Error("Scénario enregistré, mais création du webhook impossible.");
        webhookToken = created?.token ?? null;
      }
    }
    return { ok: true, webhookToken };
  });

export const deleteScenario = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => idInput.parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await sf(context.supabase).from("sf_scenarios").delete().eq("id", data.id);
    if (error) throw new Error("Suppression impossible.");
    return { ok: true };
  });

export const runScenarioNow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), payload: z.string().max(20000).optional() }).strict().parse(d))
  .handler(async ({ data, context }) => {
    const { runScenario } = await import("./engine.server");
    const { data: s } = await sf(context.supabase).from("sf_scenarios").select("*").eq("id", data.id).maybeSingle();
    if (!s) throw new Error("Scénario introuvable.");
    let payload: unknown = null;
    if (data.payload) { try { payload = JSON.parse(data.payload); } catch { payload = data.payload; } }
    return runScenario(context.supabase, s as SfScenario, "manual", payload);
  });

export const toggleScenarioActive = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), is_active: z.boolean() }).strict().parse(d))
  .handler(async ({ data, context }) => {
    const db = sf(context.supabase);
    const { data: scenario } = await db.from("sf_scenarios").select("trigger_type").eq("id", data.id).eq("user_id", context.userId).maybeSingle();
    if (!scenario) throw new Error("Scénario introuvable.");
    const { error } = await db.from("sf_scenarios").update({ is_active: data.is_active, next_run_at: data.is_active && scenario.trigger_type === "schedule" ? new Date().toISOString() : null }).eq("id", data.id).eq("user_id", context.userId);
    if (error) throw new Error("Changement de statut impossible.");
    return { ok: true };
  });
