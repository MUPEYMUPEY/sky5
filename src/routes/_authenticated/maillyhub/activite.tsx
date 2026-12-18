import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
import { workspaceQuery } from '@/maillyhub/components/WorkspacePages';
export const Route = createFileRoute('/_authenticated/maillyhub/activite')({
 loader: async ({context})=>{await context.queryClient.ensureQueryData(dashboardQuery());await context.queryClient.ensureQueryData(workspaceQuery('activite'));},
 head:()=>({meta:[{title:'Journaux d’activités — MAILLY HUB'},{name:'description',content:'Consultez le journal d’audit de votre espace.'},{property:'og:title',content:'Journaux d’activités — MAILLY HUB'},{property:'og:description',content:'Consultez le journal d’audit de votre espace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:()=> <Dashboard section="activite"/>,
});
