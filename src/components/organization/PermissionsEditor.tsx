import { applications } from "@/lib/laboratory";
import type { Permissions } from "@/lib/organization-permissions";

export function PermissionsEditor({ value, onChange, disabled = false }: { value: Permissions; onChange: (value: Permissions) => void; disabled?: boolean }) {
  return <div className="grid gap-3 sm:grid-cols-2">{applications.map(app => <label key={app.key} className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm"><span>{app.name}</span><select aria-label={`Accès ${app.name}`} disabled={disabled} value={value[app.key] ?? "none"} onChange={e => onChange({ ...value, [app.key]: e.target.value as Permissions[string] })} className="rounded border bg-background p-2"><option value="none">Interdit</option><option value="read">Lecture seule</option><option value="write">Modification</option></select></label>)}</div>;
}
