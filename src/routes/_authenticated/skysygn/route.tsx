import { createFileRoute, Outlet } from '@tanstack/react-router';
import { importedRouteHead } from '@/lib/imported-route-head';
export const Route = createFileRoute('/_authenticated/skysygn')({
 head: () => importedRouteHead({meta:[{title:'SkySygn — Documents et signatures'},{name:'description',content:'Gérez et signez vos documents dans SkySygn.'}]}, 'SkySygn'),
 component: () => <div className="skysygn-theme"><Outlet /></div>,
});
