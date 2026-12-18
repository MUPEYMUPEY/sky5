// SKY FLOW view of the shared Lab action registry (the same toolbox MyMackenzy and Smart Teams use). Read-only reuse: nothing here changes the registry.
import type { FieldDef } from "./modules";

type JsonSchema = { type?: string; enum?: string[]; description?: string; properties?: Record<string, JsonSchema>; required?: string[] };
export type LabModuleDto = { id: string; app: string; appName: string; action: string; label: string; description: string; fields: FieldDef[]; required: string[] };

const EXTRA_NAMES: Record<string, string> = { lab: "Laboratoire", planification: "Planification", planagenda: "Plan Agenda", tableau_blanc: "Tableau blanc", web: "Web", studio: "Studio" };
const human = (s: string) => { const t = s.replace(/[_-]+/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };

export const labModuleId = (app: string, action: string) => `lab.${app}.${action}`;
export function parseLabModuleId(id: string) {
  const m = /^lab\.([^.]+)\.(.+)$/.exec(id);
  return m && m[1] && m[2] ? { app: m[1], action: m[2] } : null;
}

export async function listLabModuleDtos(): Promise<LabModuleDto[]> {
  const [{ buildLabAgentTools, LAB_AUTOMATION_APPS }, { applications }] = await Promise.all([import("@/lib/assistant-apps.server"), import("@/lib/laboratory")]);
  const names = new Map<string, string>(applications.map((a) => [a.key, a.name]));
  return buildLabAgentTools(LAB_AUTOMATION_APPS)
    .map((t) => {
      const schema = t.parameters as JsonSchema;
      const props = schema.properties ?? {};
      const fields: FieldDef[] = Object.entries(props).map(([key, p]) => ({
        key,
        label: human(key),
        required: (schema.required ?? []).includes(key),
        ...(p.description ? { placeholder: p.description.slice(0, 160) } : {}),
        ...(p.enum ? { options: p.enum } : {}),
        ...(p.type === "object" || p.type === "array" || /description|contenu|body|texte|message|notes?$/i.test(key) ? { multiline: true } : {}),
      }));
      return {
        id: labModuleId(t.app, t.action),
        app: t.app,
        appName: names.get(t.app) ?? EXTRA_NAMES[t.app] ?? human(t.app),
        action: t.action,
        label: human(t.action),
        description: t.description.replace(/^\[[^\]]+\]\s*/, ""),
        fields,
        required: schema.required ?? [],
      };
    })
    .sort((a, b) => a.appName.localeCompare(b.appName, "fr") || a.label.localeCompare(b.label, "fr"));
}

/** Turns the string values typed in the canvas into the types the action's schema expects; empty values are left out. */
export async function coerceLabInput(app: string, action: string, cfg: Record<string, string>) {
  const { buildLabAgentTools } = await import("@/lib/assistant-apps.server");
  const tool = buildLabAgentTools([app]).find((t) => t.action === action);
  if (!tool) return null;
  const props = (tool.parameters as JsonSchema).properties ?? {};
  const out: Record<string, unknown> = {};
  for (const [key, raw] of Object.entries(cfg)) {
    const value = raw.trim();
    if (!value) continue;
    const type = props[key]?.type;
    if (type === "number" || type === "integer") {
      const n = Number(value);
      if (Number.isNaN(n)) throw new Error(`« ${key} » doit être un nombre.`);
      out[key] = n;
    } else if (type === "boolean") out[key] = /^(true|vrai|oui|1)$/i.test(value);
    else if (type === "object" || type === "array") {
      try { out[key] = JSON.parse(value); } catch { throw new Error(`« ${key} » doit être du JSON valide.`); }
    } else out[key] = raw;
  }
  return out;
}
