import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Keep legacy URLs and wrappers; canonical body classes also cover portalled dialogs.
const THEMES = [
  ["/sky/cloud", "skycloud"],
  ["/s", "skycloud"],
  ["/reset-password", "skycloud"],
  ["/angelo", "angelo"],
  ["/businessplan", "businessplan"],
  ["/calendsky", "calendsky"],
  ["/etudedemarche", "etudedemarche"],
  ["/financierplan", "financierplan"],
  ["/ocktavus", "ocktavus"],
  ["/planning", "planagenda"],
  ["/sendy", "sendy"],
  ["/sky", "sky"],
  ["/skydoc", "skydoc"],
  ["/skyfacturation", "skyfacturation"],
  ["/skytab", "skytab"],
  ["/skytask", "skytask"],
  ["/smartteams", "smartteams"],
] as const;

export function AppThemeBoundary() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const match = THEMES.find(([path]) => pathname === path || pathname.startsWith(`${path}/`));
  const theme = match ? `${match[1]}-theme` : null;
  useEffect(() => {
    if (!theme) return;
    document.body.classList.add(theme);
    return () => document.body.classList.remove(theme);
  }, [theme]);
  return null;
}
