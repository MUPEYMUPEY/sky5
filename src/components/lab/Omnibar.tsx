import { useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { CommandDialog, CommandInput } from "@/components/ui/command";
import { EntitySearchResults } from "./EntitySearch";

export function Omnibar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && !event.repeat && !event.isComposing) { event.preventDefault(); setOpen(value => !value); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return <CommandDialog open={open} onOpenChange={value => { setOpen(value); if (!value) setQuery(""); }} shouldFilter={false} title="Recherche globale du Lab" description="Rechercher dans vos applications">
    <CommandInput aria-label="Recherche globale du Lab" placeholder="Rechercher dans le Lab…" value={query} onValueChange={setQuery} maxLength={120} />
    <EntitySearchResults query={query} enabled={open} onSelect={entity => { setOpen(false); setQuery(""); void router.navigate({ href: entity.url }); }} />
  </CommandDialog>;
}
