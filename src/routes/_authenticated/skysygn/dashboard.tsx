import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/skysygn/components/workspace';

export const Route = createFileRoute('/_authenticated/skysygn/dashboard')({
  head: () => ({ meta: [
    { title: 'Tableau de bord — SkySygn' },
    { name: 'description', content: 'Gérez vos documents PDF et suivez leurs signatures dans votre espace personnel.' },
    { property: 'og:title', content: 'Tableau de bord — SkySygn' },
    { property: 'og:description', content: 'Votre espace personnel de signature de documents PDF.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: () => <Workspace view="dashboard" />,
});