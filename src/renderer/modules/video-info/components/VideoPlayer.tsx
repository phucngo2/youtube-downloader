import { videoInfoAtom } from "@renderer/stores";
import { Title } from "@mantine/core";
import { useAtomValue } from "jotai";

export const VideoPlayer = (): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);
  return (
    <div className="flex flex-col min-w-0 gap-3">
      <div className="w-full aspect-video rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          src={videoInfo?.embedUrl}
        ></iframe>
      </div>
      <Title order={5} lineClamp={2}>
        {videoInfo?.title}
      </Title>
    </div>
  );
};
