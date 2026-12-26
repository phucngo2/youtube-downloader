import {
  ButtonCloseModal,
  CancelDownloadButton,
  DownloadModalControlsSuccess,
} from "@renderer/modules/download-modal/components";
import { useDownloadControls } from "@renderer/modules/download-modal/hooks/use-download-controls";
import { useDownloadProgress } from "@renderer/modules/download-modal/hooks";
import { Button, Group, rem } from "@mantine/core";
import { ContextModalProps } from "@mantine/modals";
import { DownloadStatusEnum } from "@main/types";
import {
  IconPlayerPause,
  IconPlayerPlay,
  IconRefresh,
} from "@tabler/icons-react";

interface Props {
  context: ContextModalProps["context"];
  id: string;
  itag: number;
  previewConfirmOpen?: boolean;
}

export const DownloadModalControls: React.FC<Props> = ({
  context,
  id,
  itag,
  previewConfirmOpen,
}) => {
  const { downloadProgress } = useDownloadProgress();
  const { pause, resume } = useDownloadControls();

  const handleClose = (): void => {
    context.closeModal(id);
  };

  switch (downloadProgress.status) {
    case DownloadStatusEnum.Pending: {
      return <></>;
    }

    case DownloadStatusEnum.Downloading: {
      return (
        <Group>
          <Button
            variant="light"
            color="yellow"
            onClick={pause}
            leftSection={
              <IconPlayerPause
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            }
          >
            Pause
          </Button>
          <CancelDownloadButton
            handleClose={handleClose}
            itag={itag}
            previewConfirmOpen={previewConfirmOpen}
          />
        </Group>
      );
    }

    case DownloadStatusEnum.Paused: {
      return (
        <Group>
          <Button
            color="green"
            onClick={resume}
            leftSection={
              <IconPlayerPlay
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            }
          >
            Resume
          </Button>
          <CancelDownloadButton
            handleClose={handleClose}
            itag={itag}
            previewConfirmOpen={previewConfirmOpen}
          />
        </Group>
      );
    }

    case DownloadStatusEnum.Failed: {
      return (
        <Group>
          <ButtonCloseModal handleClose={handleClose} />
          <Button
            onClick={resume}
            leftSection={
              <IconRefresh
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            }
          >
            Retry
          </Button>
        </Group>
      );
    }

    default: {
      return (
        <Group>
          <ButtonCloseModal handleClose={handleClose} />
          <DownloadModalControlsSuccess />
        </Group>
      );
    }
  }
};
