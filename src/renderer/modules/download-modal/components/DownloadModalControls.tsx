import {
  ButtonCloseModal,
  CancelDownloadButton,
  DownloadModalControlsSuccess,
} from "@renderer/modules/download-modal/components";
import { useDownloadProgress } from "@renderer/modules/download-modal/hooks";
import { Group } from "@mantine/core";
import { ContextModalProps } from "@mantine/modals";
import { DownloadStatusEnum } from "@main/types";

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

  const handleClose = (): void => {
    context.closeModal(id);
  };

  switch (downloadProgress.status) {
    case DownloadStatusEnum.Pending: {
      return <></>;
    }

    case DownloadStatusEnum.Downloading: {
      return (
        <CancelDownloadButton
          handleClose={handleClose}
          itag={itag}
          previewConfirmOpen={previewConfirmOpen}
        />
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
