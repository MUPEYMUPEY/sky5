import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useEffect } from 'react';
import { importedRouteHead } from '@/lib/imported-route-head';
export const Route = createFileRoute('/_authenticated/duplyless')({
  head: () => importedRouteHead({}, 'DUPLYLESS · Espace de travail'),
  component: DuplylessLayout,
});
function DuplylessLayout() {
  useEffect(() => {
    document.body.classList.add('duplyless-theme');
    return () => document.body.classList.remove('duplyless-theme');
  }, []);
  return <div className="duplyless-theme"><Outlet /></div>;
}
