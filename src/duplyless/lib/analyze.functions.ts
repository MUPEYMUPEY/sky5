import { dpl } from "./db";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  extractBrand, extractMeta, fetchRenderedHtml, fetchScreenshot, fetchStylesheets, splitSections, withBase,
} from "./analyze.server";

const schema = z.object({
  projectId: z.string().uuid(),
  viewport: z.enum(["Desktop", "Tablette", "Mobile"]),
  delay: z.number().int().min(0).max(15000),
  cookies: z.boolean(),
  bypass: z.boolean(),
});

export type AnalyzeResult =
  | { ok: true; sections: number; status: number }
  | { ok: false; code: "missing_key" | "no_url" | "unreachable" | "save_failed"; message: string };

export const analyzeSite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data, context }): Promise<AnalyzeResult> => {
    const { analyzeSiteForOwner } = await import("./analyze-tools.server");
    return analyzeSiteForOwner(data, context);
  });
