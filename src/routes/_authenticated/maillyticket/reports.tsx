import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/reports")({
  head: () => ({ meta: [
    { title: "Rapports — Ultra Smart" },
    { name: "description", content: "Consultez la répartition de vos tickets par statut." },
    { property: "og:title", content: "Rapports — Ultra Smart" },
    { property: "og:description", content: "Consultez la répartition de vos tickets par statut." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="reports" />; }
