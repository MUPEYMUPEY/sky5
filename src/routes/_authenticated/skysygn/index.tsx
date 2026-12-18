import { createFileRoute, redirect } from '@tanstack/react-router';
import { importedRouteHead } from '@/lib/imported-route-head';
export const Route = createFileRoute('/_authenticated/skysygn/')({
  head: () => importedRouteHead({meta:[{title:'SkySygn — Signature électronique'},{name:'description',content:'Votre espace SkySygn de gestion documentaire et de signature électronique.'}]}, 'SkySygn'),
  beforeLoad: () => { throw redirect({to:'/skysygn/dashboard'}); },
});
