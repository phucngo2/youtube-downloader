import {
  VideoTagsCopy,
  VideoTagsEmpty,
} from "@renderer/modules/video-info/components";
import { videoInfoAtom } from "@renderer/stores";
import { Badge, Group, Paper, Text } from "@mantine/core";
import { useAtomValue } from "jotai";

export const VideoTags = (): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);
  if (!videoInfo?.keywords?.length) {
    return <VideoTagsEmpty />;
  }
  return (
    <Paper p="md" className="flex flex-col min-w-0 gap-3">
      <Group justify="space-between" wrap="nowrap">
        <Text size="sm" fw={600}>
          Keywords
        </Text>
        <VideoTagsCopy />
      </Group>
      <Group gap="xs">
        {videoInfo?.keywords.map((item) => (
          <Badge key={item} tt="none" variant="light" radius="sm">
            {item}
          </Badge>
        ))}
      </Group>
    </Paper>
  );
};
