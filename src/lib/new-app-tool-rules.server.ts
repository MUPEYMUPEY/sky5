import { z } from "zod";
import type { Action, Ctx } from "./assistant-apps.server";
import { ACTION_BASE_CLIENT } from "./cross-app-rules.server";
import { executeToolOnce, type ExecutionStore } from "./tool-execution.server";

export const text = (meaning: string, max = 200) => z.string().trim().min(1).max(max).describe(meaning);
export const id = (meaning: string) => z.string().uuid().describe(meaning);
export const limit = z.number().int().min(1).max(50).optional().default(20).describe("Nombre maximal de résultats ; absent : 20, maximum : 50.");
export const requestId = id("Clé de la demande ; absent : empreinte des paramètres. Réutiliser la même clé pour une répétition, jamais pour une autre demande.").optional();
export const contains = (value: string) => `%${value.replace(/[%_\\,()]/g, " ").trim()}%`;
export function checked<T>(result: { data: T; error: unknown }, message = "Opération impossible."): T {
  if (result.error || result.data === null) throw new Error(message);
  return result.data;
}
export async function owned(ctx: Ctx, table: string, resourceId: string, column = "user_id") {
  const row = checked(await ctx.db.from(table).select("*").eq("id", resourceId).eq(column, ctx.userId).single(), "Élément introuvable ou inaccessible.");
  return row;
}
/** Explicit read/write classification: AI analysis, exports and delegations are billable writes. */
export function appTool<S extends z.ZodRawShape>(app: string, name: string, description: string, shape: S, write: boolean, run: (ctx: Ctx, data: z.infer<z.ZodObject<S>>) => Promise<unknown>, store?: ExecutionStore): Action {
  const input = z.object(shape).strict();
  return { description, input, run: async (ctx, raw: unknown) => {
    z.string().uuid().parse(ctx.userId);
    const data = input.parse(raw);
    const db = Reflect.get(ctx.db, ACTION_BASE_CLIENT) as Ctx["db"] | undefined;
    const safe = { ...ctx, db: db ?? ctx.db };
    return write ? executeToolOnce(ctx.userId, `${app}__${name}`, data, () => run(safe, data), store) : run(safe, data);
  } };
}
