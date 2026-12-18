import { createServerFn } from "@tanstack/react-start";
import type { OrganizationClient } from "./organization.server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { skyScope, skyCommand, skySettings } from "./skytask-permissions";
export const getSkyTask = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => skyScope.parse(data))
  .handler(async ({ data, context }) => {
    const { readSky } = await import("./skytask.server");
    return readSky(context.supabase as unknown as OrganizationClient, context.userId, data.organizationId);
  });
export const mutateSkyTask = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => skyCommand.parse(data))
  .handler(async ({ data, context }) => {
    const { writeSky } = await import("./skytask.server");
    return writeSky(context.supabase as unknown as OrganizationClient, context.userId, data);
  });
export const saveSkySettings = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => skySettings.parse(data))
  .handler(async ({ data, context }) => {
    const db = context.supabase as unknown as OrganizationClient;
    const result = await db.from("skytask_user_settings").upsert({ ...data, user_id: context.userId, updated_at: new Date().toISOString() }, { onConflict: "user_id" }).select("*").single();
    if (result.error) throw new Error("Impossible d’enregistrer vos réglages personnels.");
    return result.data;
  });
