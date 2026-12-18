import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
export const Route = createFileRoute('/_authenticated/maillyhub/agents')({
 loader: async ({context})=>{await context.queryClient.ensureQueryData(dashboardQuery());},
 head:()=>({meta:[{title:'Agents IA — MAILLY HUB'},{name:'description',content:'Gérez vos agents IA et leur configuration.'},{property:'og:title',content:'Agents IA — MAILLY HUB'},{property:'og:description',content:'Gérez vos agents IA et leur configuration.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:()=> <Dashboard section="agents"/>,
});
