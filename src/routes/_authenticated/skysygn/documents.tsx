import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/skysygn/components/workspace";

export const Route = createFileRoute("/_authenticated/skysygn/documents")({
  head: () => ({ meta: [
    { title: "Documents — SkySygn" },
    { name: "description", content: "Gérez vos documents dans votre espace personnel SkySygn." },
    { property: "og:title", content: "Documents — SkySygn" },
    { property: "og:description", content: "Votre espace personnel de signature électronique." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: () => <Workspace view="documents" />,
});
