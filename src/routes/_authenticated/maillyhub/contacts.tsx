import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
import { workspaceQuery } from '@/maillyhub/components/WorkspacePages';
export const Route = createFileRoute('/_authenticated/maillyhub/contacts')({
 loader: async ({context})=>{await context.queryClient.ensureQueryData(dashboardQuery());await context.queryClient.ensureQueryData(workspaceQuery('contacts'));},
 head:()=>({meta:[{title:'Contacts — MAILLY HUB'},{name:'description',content:'Consultez les contacts et leur fil d’activité.'},{property:'og:title',content:'Contacts — MAILLY HUB'},{property:'og:description',content:'Consultez les contacts et leur fil d’activité.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:()=> <Dashboard section="contacts"/>,
});
