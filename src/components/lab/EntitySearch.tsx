import { CommandGroup, CommandItem, CommandList } from "@/components/ui/command";
import type { LabEntity } from "@/lib/lab-entities";
import { AppIcon, appName, labError, useEntitySearch } from "./entity-ui";

export function EntitySearchResults({ query, enabled, app, exclude, onSelect, disabled = false }: { query: string; enabled: boolean; app?: string; exclude?: { app: string; id: string }; onSelect: (entity: LabEntity) => void; disabled?: boolean }) {
  const result = useEntitySearch(query, enabled, app);
  const items = !result.waiting && query.trim().length >= 2 ? (result.data?.items ?? []).filter(item => item.app !== exclude?.app || item.id !== exclude?.id) : [];
  const groups = [...new Set(items.map(item => item.app))];
  return <CommandList aria-label="Résultats de recherche">
    <div className="px-4 py-3 text-sm text-muted-foreground" role="status">
      {!result.userId ? "Connectez-vous pour rechercher dans le Lab." : query.trim().length < 2 ? "Rechercher une entité…" : result.waiting || result.isFetching ? "Recherche en cours…" : result.isError ? labError(result.error) : !items.length ? "Aucun résultat." : `${items.length} résultat(s)`}
    </div>
    {groups.map(group => <CommandGroup key={group} heading={appName(group)}>{items.filter(item => item.app === group).map(item => <CommandItem key={`${item.app}:${item.id}`} value={`${item.app}:${item.id}`} disabled={disabled} onSelect={() => onSelect(item)}><AppIcon app={item.app} /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{item.title}</span>{item.subtitle && <span className="block truncate text-xs text-muted-foreground">{item.subtitle}</span>}</span></CommandItem>)}</CommandGroup>)}
    {result.data?.unavailable.length && !result.waiting ? <p className="px-4 py-2 text-xs text-muted-foreground">Applications indisponibles : {result.data.unavailable.join(", ")}</p> : null}
  </CommandList>;
}
