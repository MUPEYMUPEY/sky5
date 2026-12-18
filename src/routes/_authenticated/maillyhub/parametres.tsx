import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/maillyhub/components/Dashboard';
import { dashboardQuery } from '@/maillyhub/lib/dashboard-query';
import { workspaceQuery } from '@/maillyhub/components/WorkspacePages';
export const Route = createFileRoute('/_authenticated/maillyhub/parametres')({
 loader: async ({context})=>{await context.queryClient.ensureQueryData(dashboardQuery());await context.queryClient.ensureQueryData(workspaceQuery('parametres'));},
 head:()=>({meta:[{title:'Paramètres — MAILLY HUB'},{name:'description',content:'Consultez votre profil et la configuration des services.'},{property:'og:title',content:'Paramètres — MAILLY HUB'},{property:'og:description',content:'Consultez votre profil et la configuration des services.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:()=> <Dashboard section="parametres"/>,
});
