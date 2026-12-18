import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/automations")({
  head: () => ({ meta: [
    { title: "Automatisations — Ultra Smart" },
    { name: "description", content: "Consultez le suivi des analyses de vos e-mails." },
    { property: "og:title", content: "Automatisations — Ultra Smart" },
    { property: "og:description", content: "Consultez le suivi des analyses de vos e-mails." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="automations" />; }
