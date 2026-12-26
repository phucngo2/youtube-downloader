import ImgYoutubeIcon from "@renderer/static/youtube_icon.png";
import { Text, Title as MantineTitle } from "@mantine/core";

export const Title = (): React.JSX.Element => {
  return (
    <div className="flex flex-col gap-1">
      <MantineTitle order={2} className="flex flex-row items-center gap-3">
        <button
          type="button"
          aria-label="Reload app"
          title="Reload app"
          className="cursor-pointer"
          onClick={() => window.location.reload()}
        >
          <img src={ImgYoutubeIcon} height={24} width={24} />
        </button>
        YouTube Downloader
      </MantineTitle>
      <Text size="sm" c="dimmed">
        Paste a video link or ID to get started
      </Text>
    </div>
  );
};
