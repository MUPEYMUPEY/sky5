export type MetricTicket = {
  pipeline_id: string; status: string; column_id: string | null; created_at: string;
  first_response_at: string | null; resolved_at: string | null;
};
export function ticketMetrics(tickets: MetricTicket[]) {
  const delays = (field: "first_response_at" | "resolved_at") => tickets.flatMap((ticket) => {
    const end = ticket[field];
    if (!end || (field === "resolved_at" && ticket.status !== "resolved")) return [];
    const seconds = (Date.parse(end) - Date.parse(ticket.created_at)) / 1000;
    return Number.isFinite(seconds) && seconds >= 0 ? [seconds] : [];
  });
  const response = delays("first_response_at");
  const resolution = delays("resolved_at");
  const resolved = tickets.filter((ticket) => ticket.status === "resolved").length;
  const average = (values: number[]) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  const volumes: Record<string, number> = {};
  for (const ticket of tickets) {
    const column = ticket.column_id ?? ticket.status;
    volumes[column] = (volumes[column] ?? 0) + 1;
  }
  return { total: tickets.length, resolved, resolutionRate: tickets.length ? resolved / tickets.length * 100 : 0,
    firstResponseSeconds: average(response), resolutionSeconds: average(resolution),
    responseSamples: response.length, resolutionSamples: resolution.length, volumes };
}