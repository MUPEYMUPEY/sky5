import { queryOptions, useQuery } from "@tanstack/react-query";
import { listLabModules } from "./lab-catalog.functions";
import { registerModules, type ModuleDef } from "./modules";

const PALETTE = ["#22c55e", "#ec4899", "#06b6d4", "#f97316", "#8b5cf6", "#14b8a6", "#eab308", "#3b82f6", "#ef4444"];
const colorFor = (app: string) => PALETTE[[...app].reduce((h, c) => h + c.charCodeAt(0), 0) % PALETTE.length] ?? "#22c55e";

export const labModulesQuery = queryOptions({
  queryKey: ["skyflow", "lab-modules"],
  staleTime: Infinity,
  queryFn: async () => {
    const list = await listLabModules();
    const defs: ModuleDef[] = list.map((m) => ({ id: m.id, app: m.app, appName: m.appName, label: m.label, kind: "action", color: colorFor(m.app), description: m.description, fields: m.fields, outputs: ["(résultat de l'action)"] }));
    registerModules(defs);
    return defs;
  },
});
export const useLabModules = () => useQuery(labModulesQuery);
