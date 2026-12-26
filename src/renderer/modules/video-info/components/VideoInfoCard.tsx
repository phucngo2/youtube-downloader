import { VideoDownload } from "@renderer/modules/video-download/components";
import { VideoDetail } from "@renderer/modules/video-info/components";
import { Card } from "@mantine/core";

export const VideoInfoCard = (): React.JSX.Element => {
  return (
    <Card
      padding="lg"
      withBorder
      className="flex-1 gap-6 scrollbar-stable bottom-container"
      style={{ overflowY: "auto" }}
    >
      <VideoDetail />
      <VideoDownload />
    </Card>
  );
};
