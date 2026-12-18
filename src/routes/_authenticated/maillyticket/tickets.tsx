import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/tickets")({
  head: () => ({ meta: [
    { title: "Tickets — Ultra Smart" },
    { name: "description", content: "Consultez vos tickets clients et leur statut." },
    { property: "og:title", content: "Tickets — Ultra Smart" },
    { property: "og:description", content: "Consultez vos tickets clients et leur statut." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="tickets" />; }
