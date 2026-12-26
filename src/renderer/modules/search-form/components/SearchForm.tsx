import { SEARCH_FORM_CONFIG } from "@renderer/modules/search-form/config";
import { useVideoInfoMutation } from "@renderer/modules/search-form/queries";
import { InputSearch } from "@renderer/modules/search-form/components";
import { ISearchForm } from "@renderer/modules/search-form/types";
import { videoInfoAtom } from "@renderer/stores";
import { LoadingOverlay } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useSetAtom } from "jotai";

export const SearchForm = (): React.JSX.Element => {
  const setVideoInfo = useSetAtom(videoInfoAtom);
  const form = useForm<ISearchForm>(SEARCH_FORM_CONFIG);
  // Submit search form
  const { mutateAsync, isPending: videoInfoPending } = useVideoInfoMutation();

  const handleSubmit = async (values: ISearchForm): Promise<void> => {
    const res = await mutateAsync(values.keyword);
    setVideoInfo(res);
  };

  return (
    <form
      className="flex flex-col w-full"
      onSubmit={form.onSubmit(handleSubmit)}
    >
      <LoadingOverlay
        loaderProps={{
          type: "dots",
        }}
        visible={videoInfoPending}
      />
      <InputSearch form={form} />
    </form>
  );
};
