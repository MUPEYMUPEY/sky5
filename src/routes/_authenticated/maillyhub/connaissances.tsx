import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
import { knowledgeQuery } from '@/maillyhub/lib/knowledge-query';
export const Route = createFileRoute('/_authenticated/maillyhub/connaissances')({
  loader: async ({ context }) => { await Promise.all([context.queryClient.ensureQueryData(dashboardQuery()), context.queryClient.ensureQueryData(knowledgeQuery())]); },
  head: () => ({ meta: [{ title: 'Base de connaissances — MAILLY HUB' }, { name: 'description', content: 'Gérez les documents de vos agents et recherchez dans les connaissances de votre espace.' }, { property: 'og:title', content: 'Base de connaissances — MAILLY HUB' }, { property: 'og:description', content: 'Documents partagés, connaissances par agent et recherche plein texte.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  errorComponent: ({ error }) => <p role="alert" className="p-6">{error instanceof Error ? error.message : "Chargement indisponible"}</p>,
  notFoundComponent: () => <p>Page MAILLY HUB introuvable.</p>,
  component: () => <Dashboard section="connaissances" />,
});