import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
export function OrganizationFrame({ title, children }: { title: string; children: ReactNode }) {
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-8">
    <nav aria-label="Organisation" className="flex flex-wrap gap-4 text-sm">
      <Link to="/dashboard">Laboratoire</Link><Link to="/organization/team">Mon Équipe & Accès</Link><Link to="/organization/audit">Journal d’Audit</Link>
    </nav><h1 className="text-3xl font-semibold">{title}</h1>{children}</div></main>;
}
export function OrganizationError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return <OrganizationFrame title="Organisation indisponible"><p role="alert">{error instanceof Error ? error.message : "Impossible de charger cet espace."}</p>
    <Button onClick={async () => { await router.invalidate(); reset(); }}>Réessayer</Button></OrganizationFrame>;
}
