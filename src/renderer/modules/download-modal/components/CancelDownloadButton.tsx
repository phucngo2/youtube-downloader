import { Button, Group, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ButtonCloseModal } from "@renderer/modules/download-modal/components";
import { invokeCancelDownloadEvent } from "@renderer/modules/download-modal/handlers";
import {
  cancelMockDownload,
  isMockDownloadEnabled,
  isMockDownloadRunning,
} from "@renderer/modules/download-modal/utils";
import { videoInfoAtom } from "@renderer/stores";
import {
  IconAlertTriangle,
  IconPlayerPlay,
  IconPlayerStop,
} from "@tabler/icons-react";
import { useAtomValue } from "jotai";

interface Props {
  handleClose: () => void;
  itag: number;
  /** Dev preview: opens the confirmation right away */
  previewConfirmOpen?: boolean;
}

export const CancelDownloadButton: React.FC<Props> = ({
  handleClose,
  itag,
  previewConfirmOpen = false,
}) => {
  const videoInfo = useAtomValue(videoInfoAtom);
  const [opened, { open, close }] = useDisclosure(previewConfirmOpen);

  const handleConfirmCancelDownload = (): void => {
    if (isMockDownloadEnabled() || isMockDownloadRunning()) {
      cancelMockDownload();
      close();
      handleClose();
      return;
    }
    if (videoInfo) {
      invokeCancelDownloadEvent({
        videoId: videoInfo.videoId,
        itag: itag,
      }).then(() => {
        close();
        handleClose();
      });
    }
  };
  return (
    <Group>
      <ButtonCloseModal handleClose={() => open()} label="Cancel" />
      <Modal
        zIndex={999}
        opened={opened}
        onClose={close}
        title={
          <Group gap="xs" wrap="nowrap">
            <IconAlertTriangle
              size={20}
              color="var(--mantine-color-yellow-6)"
            />
            <div className="font-bold">
              Are you sure you want to cancel the download?
            </div>
          </Group>
        }
        centered
        // Mantine drops body top padding when a header sits above it
        styles={{ body: { paddingTop: "var(--mb-padding)" } }}
      >
        <Group justify="flex-end">
          <Button
            onClick={close}
            color="green"
            leftSection={<IconPlayerPlay size={16} />}
          >
            Continue the download!
          </Button>
          <Button
            onClick={handleConfirmCancelDownload}
            color="red"
            leftSection={<IconPlayerStop size={16} />}
          >
            Cancel the download!
          </Button>
        </Group>
      </Modal>
    </Group>
  );
};
