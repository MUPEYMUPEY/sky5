import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/settings")({
  head: () => ({ meta: [
    { title: "Paramètres — Ultra Smart" },
    { name: "description", content: "Consultez les informations de votre compte Ultra Smart." },
    { property: "og:title", content: "Paramètres — Ultra Smart" },
    { property: "og:description", content: "Consultez les informations de votre compte Ultra Smart." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="settings" />; }
