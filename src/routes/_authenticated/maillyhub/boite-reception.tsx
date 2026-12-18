import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
import { workspaceQuery } from '@/maillyhub/components/WorkspacePages';
export const Route = createFileRoute('/_authenticated/maillyhub/boite-reception')({
 loader: async ({context})=>{await context.queryClient.ensureQueryData(dashboardQuery());await context.queryClient.ensureQueryData(workspaceQuery('boite-reception'));},
 head:()=>({meta:[{title:'Boîte de réception — MAILLY HUB'},{name:'description',content:'Consultez les e-mails de chaque agent.'},{property:'og:title',content:'Boîte de réception — MAILLY HUB'},{property:'og:description',content:'Consultez les e-mails de chaque agent.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:()=> <Dashboard section="boite-reception"/>,
});
