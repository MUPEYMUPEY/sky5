import { createFileRoute } from "@tanstack/react-router";

import { Dashboard } from "@/maillyticket/components/dashboard";

export const Route = createFileRoute("/_authenticated/maillyticket/dashboard")({
  head: () => ({
    meta: [
      { title: "Tableau de bord — Ultra Smart" },
      { name: "description", content: "Pilotez vos pipelines, tickets et boîtes de réception en temps réel." },
      { property: "og:title", content: "Tableau de bord — Ultra Smart" },
      { property: "og:description", content: "Votre support client organisé, visible et intelligent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
