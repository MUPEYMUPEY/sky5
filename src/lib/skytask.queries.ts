import { queryOptions } from "@tanstack/react-query";
import { getSkyTask } from "./skytask.functions";
export const skyTaskQuery = (organizationId: string) => queryOptions({
  queryKey: ["skytask", organizationId],
  queryFn: () => getSkyTask({ data: { organizationId } }),
  staleTime: 0,
});
