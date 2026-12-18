import { createFileRoute, Link } from '@tanstack/react-router';
import { SignDocument } from '@/skysygn/components/sign-document';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
export const Route = createFileRoute('/_authenticated/skysygn/espace-client_/signer/$recipientId')({
  head: () => ({ meta: [
    { title: 'Signature depuis mon espace client — SkySygn' }, { name: 'description', content: 'Consultez et signez un document partagé dans votre espace client SkySygn.' },
    { property: 'og:title', content: 'Signature depuis mon espace client — SkySygn' }, { property: 'og:description', content: 'Signature sécurisée de votre document client.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' },
  ] }), component: ClientSigning,
});
function ClientSigning() { const { recipientId } = Route.useParams(); return <><Button variant="link" asChild className="m-4"><Link to="/skysygn/espace-client"><ArrowLeft/>Mes documents</Link></Button><SignDocument recipientId={recipientId}/></>; }
