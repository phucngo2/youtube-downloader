import { VideoDownload } from "@renderer/modules/video-download/components";
import { VideoDetail } from "@renderer/modules/video-info/components";
import {
  searchResultsAtom,
  videoInfoAtom,
  videoInfoErrorAtom,
} from "@renderer/stores";
import { Button, Card } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useAtomValue, useSetAtom } from "jotai";

export const VideoInfoCard = (): React.JSX.Element => {
  const searchResults = useAtomValue(searchResultsAtom);
  const setVideoInfo = useSetAtom(videoInfoAtom);
  const setVideoInfoError = useSetAtom(videoInfoErrorAtom);

  return (
    <Card
      padding="lg"
      withBorder
      className="flex flex-col flex-1 min-h-0 gap-6 scrollbar-stable"
      style={{ overflowY: "auto" }}
    >
      <div className="flex flex-col gap-4">
        {searchResults && (
          <Button
            variant="subtle"
            size="xs"
            className="self-start shrink-0"
            leftSection={<IconArrowLeft size={14} />}
            onClick={() => {
              setVideoInfo(null);
              setVideoInfoError(null);
            }}
          >
            Back to results
          </Button>
        )}
        <VideoDetail />
      </div>
      <VideoDownload />
    </Card>
  );
};
