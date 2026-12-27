import { useDownloadProgress } from "@renderer/modules/download-modal/hooks";
import {
  isMockDownloadEnabled,
  simulateDownload,
} from "@renderer/modules/download-modal/utils";
import { getNetworkSettings } from "@renderer/modules/settings/utils";
import {
  sendDownloadAudioEvent,
  sendDownloadVideoEvent,
} from "@renderer/modules/video-download/handlers";
import {
  appPreferencesAtom,
  savePathAtom,
  lastDownloadAtom,
  videoInfoAtom,
} from "@renderer/stores";
import { ActionIcon, Group, rem, Tooltip } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IVideoFormat } from "@main/types";
import { IconDownload, IconPlayerPlayFilled } from "@tabler/icons-react";
import { useAtomValue, useSetAtom } from "jotai";
import { useCallback } from "react";

interface Props {
  videoFormat: IVideoFormat;
  isAudio: boolean;
}

export const VideoDownloadActions: React.FC<Props> = ({
  videoFormat,
  isAudio,
}) => {
  const videoInfo = useAtomValue(videoInfoAtom);
  const savePath = useAtomValue(savePathAtom);
  const { fileNameTemplate } = useAtomValue(appPreferencesAtom);
  const setLastDownload = useSetAtom(lastDownloadAtom);
  const { clearProgress, setDownloadProgress } = useDownloadProgress();

  const openModal = useCallback(
    () =>
      modals.openContextModal({
        modal: "downloadModal",
        // Unclosable
        closeOnEscape: false,
        closeOnClickOutside: false,
        withCloseButton: false,
        // Modal location & size
        centered: true,
        size: "lg",
        // Props
        innerProps: {
          itag: videoFormat.itag,
        },
      }),
    [],
  );

  const handleDownload = (): void => {
    if (isMockDownloadEnabled()) {
      simulateDownload(
        {
          videoTitle: videoInfo!.title,
          container: videoFormat.container,
          savePath,
          totalBytes: Number(videoFormat.contentLength) || undefined,
        },
        setDownloadProgress,
      );
      openModal();
      return;
    }

    const data = {
      videoTitle: videoInfo!.title,
      itag: videoFormat.itag,
      url: videoInfo!.videoUrl,
      savePath,
      videoId: videoInfo!.videoId,
      fileNameTemplate,
      network: getNetworkSettings(),
    };
    setLastDownload({ request: data, isAudio });
    if (isAudio) {
      sendDownloadAudioEvent(data);
    } else {
      sendDownloadVideoEvent(data);
    }
    clearProgress();
    openModal();
  };

  return (
    <Group gap="xs" justify="center" wrap="nowrap" w="100%">
      <Tooltip withArrow label="Download">
        <ActionIcon variant="filled" onClick={handleDownload}>
          <IconDownload style={{ width: rem(16), height: rem(16) }} />
        </ActionIcon>
      </Tooltip>
      {!!videoFormat.url && (
        <Tooltip withArrow label="Preview">
          <ActionIcon
            variant="default"
            component="a"
            href={videoFormat.url}
            rel="noreferrer"
            target="_blank"
          >
            <IconPlayerPlayFilled style={{ width: rem(16), height: rem(16) }} />
          </ActionIcon>
        </Tooltip>
      )}
    </Group>
  );
};
