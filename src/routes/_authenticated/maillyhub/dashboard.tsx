import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/maillyhub/components/Dashboard";

import { dashboardQuery } from "@/maillyhub/lib/dashboard-query";

export const Route = createFileRoute("/_authenticated/maillyhub/dashboard")({
  loader: ({ context }) => context.queryClient.ensureQueryData(dashboardQuery()),
  head: () => ({
    meta: [
      { title: "Tableau de bord — MAILLY HUB" },
      { name: "description", content: "Suivez vos agents IA, vos contacts et leur activité." },
      { property: "og:title", content: "Tableau de bord — MAILLY HUB" },
      { property: "og:description", content: "Suivez vos agents IA, vos contacts et leur activité." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: ({ error }) => <p role="alert" className="p-6">{error instanceof Error ? error.message : "Chargement indisponible"}</p>,
  notFoundComponent: () => <p>Page MAILLY HUB introuvable.</p>,
  component: Dashboard,
});
