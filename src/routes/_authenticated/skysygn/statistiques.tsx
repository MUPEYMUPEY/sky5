import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/skysygn/components/workspace";

export const Route = createFileRoute("/_authenticated/skysygn/statistiques")({
  head: () => ({ meta: [
    { title: "Statistiques — SkySygn" },
    { name: "description", content: "Gérez vos statistiques dans votre espace personnel SkySygn." },
    { property: "og:title", content: "Statistiques — SkySygn" },
    { property: "og:description", content: "Votre espace personnel de signature électronique." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: () => <Workspace view="statistiques" />,
});
