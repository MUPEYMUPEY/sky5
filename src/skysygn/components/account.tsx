import { useRouteContext } from '@tanstack/react-router';
// Reuse the Laboratory's authenticated context; no independent authentication flow.
export function useAccount() {
  const { user } = useRouteContext({ from: '/_authenticated' });
  return { user, loading: false };
}
