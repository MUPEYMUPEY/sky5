import { createFileRoute, Outlet } from '@tanstack/react-router';
import { importedRouteHead } from '@/lib/imported-route-head';
import '@/skyflow/skyflow.css';
export const Route = createFileRoute('/_authenticated/skyflow')({ head: () => importedRouteHead({meta:[{title:'SKY FLOW — Automatisation visuelle'},{name:'description',content:'Scénarios visuels et automatisations entre vos applications du Laboratoire.'}]},'SKY FLOW'), component: Layout });
function Layout(){return <div className="skyflow-theme sf-shell"><Outlet/></div>;}
