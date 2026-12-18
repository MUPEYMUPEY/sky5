import { createFileRoute, redirect } from '@tanstack/react-router';
import { importedRouteHead } from '@/lib/imported-route-head';
export const Route = createFileRoute('/_authenticated/duplyless/')({
  head: () => importedRouteHead({}, 'DUPLYLESS · Accueil'),
  beforeLoad: () => { throw redirect({ to: '/duplyless/dashboard' }); },
});
