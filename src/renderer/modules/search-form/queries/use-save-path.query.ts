import { invokeSavePathEvent } from "@renderer/modules/search-form/handlers";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

export const useSavePathQuery = (): UseQueryResult<string | null, Error> => {
  return useQuery({
    queryKey: ["save-path"],
    queryFn: () => {
      return invokeSavePathEvent();
    },
  });
};
