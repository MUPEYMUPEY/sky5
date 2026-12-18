import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/inboxes")({
  head: () => ({ meta: [
    { title: "Boîtes de réception — Ultra Smart" },
    { name: "description", content: "Retrouvez les boîtes de réception de vos départements." },
    { property: "og:title", content: "Boîtes de réception — Ultra Smart" },
    { property: "og:description", content: "Retrouvez les boîtes de réception de vos départements." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="inboxes" />; }
