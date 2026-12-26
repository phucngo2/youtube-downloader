import { SEARCH_FORM_CONFIG } from "@renderer/modules/search-form/config";
import {
  useSearchYoutubeMutation,
  useVideoInfoMutation,
} from "@renderer/modules/search-form/queries";
import { InputSearch } from "@renderer/modules/search-form/components";
import { isYoutubeLink } from "@renderer/modules/search-form/utils";
import { ISearchForm } from "@renderer/modules/search-form/types";
import {
  addSearchHistoryAtom,
  appPreferencesAtom,
  searchResultsAtom,
  videoInfoAtom,
  videoInfoErrorAtom,
} from "@renderer/stores";
import { Alert, LoadingOverlay } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAtom, useAtomValue, useSetAtom } from "jotai";

export const SearchForm = (): React.JSX.Element => {
  const { searchEnabled, searchResultLimit, searchHistoryEnabled } =
    useAtomValue(appPreferencesAtom);
  const setVideoInfo = useSetAtom(videoInfoAtom);
  const setSearchResults = useSetAtom(searchResultsAtom);
  const addSearchHistory = useSetAtom(addSearchHistoryAtom);
  const [videoInfoError, setVideoInfoError] = useAtom(videoInfoErrorAtom);
  const form = useForm<ISearchForm>(SEARCH_FORM_CONFIG);
  // Submit search form
  const { mutateAsync, isPending: videoInfoPending } = useVideoInfoMutation();
  const { mutateAsync: searchAsync, isPending: searchPending } =
    useSearchYoutubeMutation();

  const handleSubmit = async (values: ISearchForm): Promise<void> => {
    if (searchEnabled && !isYoutubeLink(values.keyword)) {
      const res = await searchAsync({
        query: values.keyword,
        limit: searchResultLimit,
      });
      setVideoInfo(null);
      setSearchResults(res.error ? null : res.results);
      setVideoInfoError(res.error ?? null);
      if (searchHistoryEnabled && !res.error) {
        addSearchHistory(values.keyword);
      }
      return;
    }
    const res = await mutateAsync(values.keyword);
    setSearchResults(null);
    setVideoInfo(res.info);
    setVideoInfoError(res.error ?? null);
  };

  return (
    <form
      className="flex flex-col w-full gap-3"
      onSubmit={form.onSubmit(handleSubmit)}
    >
      <LoadingOverlay
        loaderProps={{
          type: "dots",
        }}
        visible={videoInfoPending || searchPending}
      />
      <InputSearch
        form={form}
        onHistorySelect={(keyword) => {
          form.setFieldValue("keyword", keyword);
          handleSubmit({ keyword });
        }}
      />
      {videoInfoError && (
        <Alert color="red" variant="light" title={videoInfoError.title}>
          {videoInfoError.message}
        </Alert>
      )}
    </form>
  );
};
