import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/maillyticket/components/workspace-page";

export const Route = createFileRoute("/_authenticated/maillyticket/pipelines")({
  head: () => ({ meta: [
    { title: "Pipelines — Ultra Smart" },
    { name: "description", content: "Consultez vos pipelines et leurs alias e-mail." },
    { property: "og:title", content: "Pipelines — Ultra Smart" },
    { property: "og:description", content: "Consultez vos pipelines et leurs alias e-mail." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

function Page() { return <WorkspacePage view="pipelines" />; }
