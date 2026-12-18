import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/maillyticket/")({
  beforeLoad: () => { throw redirect({ to: "/maillyticket/dashboard" }); },
});
