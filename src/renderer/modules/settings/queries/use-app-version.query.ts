import { invokeAppVersionEvent } from "@renderer/modules/settings/handlers";
import { useQuery } from "@tanstack/react-query";

export const useAppVersionQuery = () => {
  return useQuery({
    queryKey: ["app-version"],
    queryFn: () => {
      return invokeAppVersionEvent();
    },
    staleTime: Infinity,
  });
};
