import { humanFileSize } from "@renderer/utils";
import { Badge, Group, Table, Tooltip } from "@mantine/core";
import { IVideoFormat } from "@main/types";
import {
  IconAlertTriangle,
  IconHeadphones,
  IconVideo,
} from "@tabler/icons-react";
import { VideoDownloadActions } from "@renderer/modules/video-download/components";

interface Props {
  videoFormat: IVideoFormat;
  isPreset: boolean;
  overCap: boolean;
}

export const VideoDownloadTableRow: React.FC<Props> = ({
  videoFormat,
  isPreset,
  overCap,
}) => {
  const isAudio = videoFormat.hasAudio && !videoFormat.hasVideo;
  return (
    <Table.Tr key={videoFormat.itag}>
      <Table.Td className="font-semibold">
        {isAudio ? (
          <Group gap="xs" wrap="nowrap">
            <IconHeadphones />
            <span>{videoFormat.audioBitrate} kbps</span>
          </Group>
        ) : (
          <Group gap="xs" wrap="nowrap">
            <IconVideo />
            <span>{videoFormat.qualityLabel}</span>
            {isPreset && (
              <Badge size="sm" variant="light" color="blue">
                Recommended
              </Badge>
            )}
          </Group>
        )}
      </Table.Td>
      <Table.Td ta="center">
        <Group gap="xs" justify="center" wrap="nowrap">
          {overCap && (
            <Tooltip withArrow label="Larger than the size cap set in Settings">
              <IconAlertTriangle
                size={16}
                color="var(--mantine-color-yellow-5)"
                aria-label="Over size cap"
              />
            </Tooltip>
          )}
          <span>
            {isNaN(Number(videoFormat.contentLength))
              ? ""
              : humanFileSize(Number(videoFormat.contentLength), true)}
          </span>
        </Group>
      </Table.Td>
      <Table.Td ta="center">.{videoFormat.container}</Table.Td>
      <Table.Td ta="center">
        <VideoDownloadActions isAudio={isAudio} videoFormat={videoFormat} />
      </Table.Td>
    </Table.Tr>
  );
};
