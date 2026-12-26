import {
  DownloadModalControls,
  DownloadModalInfo,
  DownloadProgress,
} from "@renderer/modules/download-modal/components";
import { videoInfoAtom } from "@renderer/stores";
import { Title } from "@mantine/core";
import { ContextModalProps } from "@mantine/modals";
import { useAtomValue } from "jotai";

interface Props {
  itag: number;
  /** Dev preview: opens the cancel confirmation immediately */
  previewConfirmOpen?: boolean;
}

export const DownloadModal = ({
  context,
  id,
  innerProps: { itag, previewConfirmOpen },
}: ContextModalProps<Props>): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);
  return (
    <div className="min-w-[480px] flex flex-col items-center gap-6 p-2">
      <Title order={3} className="text-center">
        {videoInfo?.title}
      </Title>
      <DownloadModalInfo />
      <DownloadProgress />
      <DownloadModalControls
        itag={itag}
        context={context}
        id={id}
        previewConfirmOpen={previewConfirmOpen}
      />
    </div>
  );
};
