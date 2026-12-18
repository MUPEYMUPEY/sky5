import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppShell } from "@/maillyticket/components/app-shell";
import { WorkspaceProvider } from "@/maillyticket/components/workspace-provider";

export const Route = createFileRoute("/_authenticated/maillyticket")({
  component: MaillyTicketLayout,
});

function MaillyTicketLayout() {
  // Portalled dialogs render on <body>, so the theme class is mirrored there.
  useEffect(() => {
    document.body.classList.add("maillyticket-theme");
    return () => document.body.classList.remove("maillyticket-theme");
  }, []);
  return <div className="maillyticket-theme min-h-screen"><WorkspaceProvider><AppShell /></WorkspaceProvider></div>;
}
