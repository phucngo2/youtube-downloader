import { invokeSearchYoutubeEvent } from "@renderer/modules/search-form/handlers";
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { IYoutubeSearchResponse } from "@main/types";

export interface ISearchYoutubeVariables {
  query: string;
  limit: number;
}

export const useSearchYoutubeMutation = (): UseMutationResult<
  IYoutubeSearchResponse,
  Error,
  ISearchYoutubeVariables
> => {
  return useMutation({
    mutationKey: ["search-youtube"],
    mutationFn: ({ query, limit }: ISearchYoutubeVariables) =>
      invokeSearchYoutubeEvent(query, limit),
  });
};
