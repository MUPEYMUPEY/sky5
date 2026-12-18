import { createFileRoute } from "@tanstack/react-router";
import { SignDocument } from "@/skysygn/components/sign-document";

export const Route = createFileRoute("/skysygn-sign/$token")({
  head: () => ({ meta: [
    { title: "Signer un document — SkySygn" },
    { name: "description", content: "Signez le document qui vous est adressé avec SkySygn." },
    { property: "og:title", content: "Signer un document — SkySygn" },
    { property: "og:description", content: "Signez le document qui vous est adressé avec SkySygn." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: SignPage,
});

function SignPage() {
  const { token } = Route.useParams();
  return <div className="skysygn-theme"><SignDocument token={token}/></div>;
}
