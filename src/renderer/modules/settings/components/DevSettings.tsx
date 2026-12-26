import {
  cancelMockDownload,
  isMockDownloadEnabled,
  setMockDownloadEnabled,
  simulateDownload,
} from "@renderer/modules/download-modal/utils";
import { useDownloadProgress } from "@renderer/modules/download-modal/hooks";
import { savePathAtom } from "@renderer/stores";
import { Button, Group, Stack, Switch } from "@mantine/core";
import { modals } from "@mantine/modals";
import { DownloadStatus, DownloadStatusEnum } from "@main/types";
import { useAtomValue } from "jotai";
import { useState } from "react";

const MOCK_TOTAL_BYTES = 20 * 1024 * 1024;
const MOCK_TITLE = "Mock video";
const MOCK_CONTAINER = "mp4";

interface Props {
  onOpenPreview: () => void;
}

/** Dev-only controls for testing the download modal without the backend. */
export const DevSettings = ({ onOpenPreview }: Props): React.JSX.Element => {
  const savePath = useAtomValue(savePathAtom);
  const { setDownloadProgress, clearProgress } = useDownloadProgress();
  const [mockEnabled, setMockEnabled] = useState(isMockDownloadEnabled);

  const handleToggleMock = (checked: boolean): void => {
    setMockDownloadEnabled(checked);
    setMockEnabled(checked);
    if (!checked) cancelMockDownload();
  };

  const openDownloadModal = (previewConfirmOpen = false): void => {
    onOpenPreview();
    modals.openContextModal({
      modal: "downloadModal",
      closeOnEscape: false,
      closeOnClickOutside: false,
      withCloseButton: false,
      centered: true,
      size: "lg",
      innerProps: { itag: 0, previewConfirmOpen },
    });
  };

  const previewDownloading = (previewConfirmOpen = false): void => {
    clearProgress();
    simulateDownload(
      {
        videoTitle: MOCK_TITLE,
        container: MOCK_CONTAINER,
        savePath,
        totalBytes: MOCK_TOTAL_BYTES,
      },
      setDownloadProgress,
    );
    openDownloadModal(previewConfirmOpen);
  };

  const previewFinal = (status: DownloadStatus): void => {
    cancelMockDownload();
    setDownloadProgress({
      downloaded:
        status === DownloadStatusEnum.Success
          ? MOCK_TOTAL_BYTES
          : 0.6 * MOCK_TOTAL_BYTES,
      total: MOCK_TOTAL_BYTES,
      status,
      fullSavePath:
        status === DownloadStatusEnum.Success
          ? `${savePath}/${MOCK_TITLE}.${MOCK_CONTAINER}`
          : undefined,
      errorMessage:
        status === DownloadStatusEnum.Failed
          ? "Mock download failed"
          : undefined,
    });
    openDownloadModal();
  };

  return (
    <Stack gap="xs">
      <Switch
        label="Mock downloads (no backend)"
        checked={mockEnabled}
        onChange={(e) => handleToggleMock(e.currentTarget.checked)}
      />
      <Group gap="xs">
        <Button
          size="xs"
          variant="default"
          onClick={() => previewDownloading()}
        >
          Preview downloading
        </Button>
        <Button
          size="xs"
          variant="default"
          onClick={() => previewDownloading(true)}
        >
          Preview cancel dialog
        </Button>
        <Button
          size="xs"
          variant="default"
          onClick={() => previewFinal(DownloadStatusEnum.Success)}
        >
          Preview success
        </Button>
        <Button
          size="xs"
          variant="default"
          onClick={() => previewFinal(DownloadStatusEnum.Failed)}
        >
          Preview failed
        </Button>
      </Group>
    </Stack>
  );
};
