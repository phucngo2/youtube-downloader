import { invokeSearchEvent } from "@renderer/modules/search-form/handlers";
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { IVideoInfo } from "@main/types";

export const useVideoInfoMutation = (): UseMutationResult<
  IVideoInfo | null,
  Error,
  string
> => {
  return useMutation({
    mutationKey: ["video-info"],
    mutationFn: (searchValue: string) => {
      return invokeSearchEvent(searchValue);
    },
  });
};
