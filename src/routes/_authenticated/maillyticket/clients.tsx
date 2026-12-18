import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/clients")({
  head: () => ({ meta: [
    { title: "Clients — Ultra Smart" },
    { name: "description", content: "Consultez les informations de vos clients." },
    { property: "og:title", content: "Clients — Ultra Smart" },
    { property: "og:description", content: "Consultez les informations de vos clients." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="clients" />; }
