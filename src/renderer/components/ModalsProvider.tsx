import { DownloadModal } from "@renderer/modules/download-modal/components";
import { SettingsModal } from "@renderer/modules/settings/components";
import { ModalsProvider as MaintineModalsProvider } from "@mantine/modals";

interface Props {
  children: React.ReactNode;
}

export const ModalsProvider: React.FC<Props> = ({ children }) => {
  return (
    <MaintineModalsProvider
      modals={{ downloadModal: DownloadModal, settingsModal: SettingsModal }}
    >
      {children}
    </MaintineModalsProvider>
  );
};
