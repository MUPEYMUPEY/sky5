import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { sf } from "./db";

export const generateScenario = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ prompt: z.string().trim().min(5).max(4000), mode: z.enum(["new", "replace"]), currentNodesCount: z.number().int().min(0).max(500).optional() }).strict().parse(d))
  .handler(async ({ data, context }) => {
    const [{ resolveAppAiModel }, { generateScenarioGraph }] = await Promise.all([import("@/lib/ai-models.server"), import("./scenario-generator.server")]);
    const model = await resolveAppAiModel(context.supabase, context.userId, "skyflow");
    const g = await generateScenarioGraph(data.prompt, model);
    let id: string | null = null;
    if (data.mode === "new") {
      const { data: s, error } = await sf(context.supabase).from("sf_scenarios").insert({ user_id: context.userId, name: g.name, description: g.description, trigger_type: g.trigger_type, trigger_config: g.trigger_config, nodes: g.nodes, edges: g.edges, viewport: { x: 80, y: 120, zoom: 0.9 } }).select("id").single();
      if (error || !s) throw new Error("Le scénario généré n'a pas pu être enregistré.");
      id = s.id;
      void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, context.userId, 'skyflow:scenario_created', s.id)).catch(() => null);
    }
    return { id, ...g };
  });
