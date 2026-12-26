import { VideoDownload } from "@renderer/modules/video-download/components";
import { VideoDetail } from "@renderer/modules/video-info/components";
import { Card } from "@mantine/core";

export const VideoInfoCard = (): React.JSX.Element => {
  return (
    <Card
      padding="lg"
      withBorder
      className="flex flex-col flex-1 min-h-0 gap-6 scrollbar-stable"
      style={{ overflowY: "auto" }}
    >
      <VideoDetail />
      <VideoDownload />
    </Card>
  );
};
