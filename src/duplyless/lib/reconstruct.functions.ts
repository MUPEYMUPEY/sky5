import { dpl } from "./db";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import { aiModelSchema } from "./ai-models";

export type ReconstructResult = { ok: true } | { ok: false; message: string };

export const reconstructSite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ projectId: z.string().uuid(), model: aiModelSchema }).parse(d))
  .handler(async ({ data, context }): Promise<ReconstructResult> => {
    const { reconstructSiteForOwner } = await import("./reconstruct-tools.server");
    return reconstructSiteForOwner(data, context);
  });

