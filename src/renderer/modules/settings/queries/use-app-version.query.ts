import { invokeAppVersionEvent } from "@renderer/modules/settings/handlers";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

export const useAppVersionQuery = (): UseQueryResult<string, Error> => {
  return useQuery({
    queryKey: ["app-version"],
    queryFn: () => {
      return invokeAppVersionEvent();
    },
    staleTime: Infinity,
  });
};
