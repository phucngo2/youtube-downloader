import { useVideoInfoMutation } from "@renderer/modules/search-form/queries";
import {
  searchResultsAtom,
  videoInfoAtom,
  videoInfoErrorAtom,
} from "@renderer/stores";
import { Button, Card, Group, LoadingOverlay, Text } from "@mantine/core";
import { useSetAtom, useAtom } from "jotai";
import type { IYoutubeSearchItem } from "@main/types";

const formatDuration = (seconds?: number): string | null => {
  if (seconds === undefined) return null;

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");

  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

const formatViews = (count?: number): string | null =>
  count === undefined ? null : `${count.toLocaleString()} views`;

export const SearchResults = (): React.JSX.Element => {
  const [results, setSearchResults] = useAtom(searchResultsAtom);
  const setVideoInfo = useSetAtom(videoInfoAtom);
  const setVideoInfoError = useSetAtom(videoInfoErrorAtom);
  const { mutateAsync, isPending } = useVideoInfoMutation();

  const handleSelect = async (item: IYoutubeSearchItem): Promise<void> => {
    const res = await mutateAsync(item.url);
    setVideoInfoError(res.error ?? null);

    if (res.error) return;

    setVideoInfo(res.info);
    setSearchResults(null);
  };

  return (
    <Card
      padding={0}
      withBorder
      className="flex flex-col flex-1 min-h-0 overflow-hidden"
    >
      <LoadingOverlay visible={isPending} loaderProps={{ type: "dots" }} />
      <Group justify="space-between" px="md" pt="md">
        <Text fw={600}>{results?.length ?? 0} results</Text>
        <Button
          variant="subtle"
          size="xs"
          onClick={() => setSearchResults(null)}
        >
          Clear
        </Button>
      </Group>

      {results?.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-dimmed">
          No videos found
        </div>
      ) : (
        <div className="flex flex-col gap-2 overflow-y-auto min-h-0 px-4 pb-4 mt-3">
          {results?.map((item) => {
            const meta = [
              item.author,
              item.isLive ? "Live" : formatDuration(item.lengthSeconds),
              formatViews(item.viewCount),
            ].filter(Boolean);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="flex gap-3 p-2 rounded-md text-left hover:bg-(--mantine-color-default-hover) cursor-pointer"
              >
                {item.thumbnailUrl && (
                  <img
                    src={item.thumbnailUrl}
                    alt=""
                    className="w-32 aspect-video object-cover rounded-md shrink-0"
                  />
                )}
                <div className="flex flex-col min-w-0 gap-1">
                  <Text fw={600} lineClamp={2}>
                    {item.title}
                  </Text>
                  <Text size="sm" c="dimmed" truncate="end">
                    {meta.join(" · ")}
                  </Text>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
};
