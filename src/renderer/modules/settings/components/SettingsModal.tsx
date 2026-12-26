import {
  invokeOpenDirDialog,
  invokeOpenFileDialog,
  invokeSavePathEvent,
} from "@renderer/modules/search-form/handlers";
import { useSavePathAtom } from "@renderer/modules/search-form/hooks";
import type {
  INetworkConfig,
  NetworkMode,
} from "@renderer/modules/settings/types";
import { useAppVersionQuery } from "@renderer/modules/settings/queries";
import { AppStorage, DEFAULT_NETWORK_CONFIG } from "@renderer/utils";
import {
  ActionIcon,
  Button,
  Group,
  MantineColorScheme,
  rem,
  SegmentedControl,
  Stack,
  Switch,
  Text,
  TextInput,
  Tooltip,
  useMantineColorScheme,
} from "@mantine/core";
import { ContextModalProps } from "@mantine/modals";
import {
  IconCookie,
  IconDownload,
  IconRotateClockwise,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";

// App default theme (matches defaultColorScheme in main.tsx)
const DEFAULT_THEME: MantineColorScheme = "dark";

export const SettingsModal = ({
  context,
  id,
}: ContextModalProps): React.JSX.Element => {
  const { savePath, setSavePath } = useSavePathAtom();
  // Theme applies immediately on change
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const { data: appVersion } = useAppVersionQuery();

  // Local draft; nothing is applied until Save
  const [draftSavePath, setDraftSavePath] = useState(savePath);
  const [draftNetwork, setDraftNetwork] = useState<INetworkConfig>(() =>
    AppStorage.getNetworkConfig(),
  );

  // Proxy and agent switches share one mode, so only one can be on
  const setMode = (mode: NetworkMode): void =>
    setDraftNetwork((prev) => ({ ...prev, mode }));

  const isMissingRequiredField =
    (draftNetwork.mode === "proxy" && !draftNetwork.proxyUrl.trim()) ||
    (draftNetwork.mode === "agent" && !draftNetwork.localAddress.trim());

  const handleBrowseSavePath = async (): Promise<void> => {
    const res = await invokeOpenDirDialog();
    if (!res.canceled && res.filePath) {
      setDraftSavePath(res.filePath);
    }
  };

  const handleBrowseCookies = async (): Promise<void> => {
    const res = await invokeOpenFileDialog();
    if (!res.canceled && res.filePath) {
      setDraftNetwork((prev) => ({ ...prev, cookieFilePath: res.filePath! }));
    }
  };

  // Resets the draft to defaults; the theme applies immediately, the rest on Save
  const handleResetDefaults = async (): Promise<void> => {
    const defaultSavePath = await invokeSavePathEvent();
    setDraftSavePath(defaultSavePath || draftSavePath);
    setColorScheme(DEFAULT_THEME);
    setDraftNetwork({ ...DEFAULT_NETWORK_CONFIG });
  };

  const handleSave = (): void => {
    AppStorage.setNetworkConfig(draftNetwork);
    if (draftSavePath && draftSavePath !== savePath) {
      setSavePath(draftSavePath);
    }
    context.closeModal(id);
  };

  return (
    <Stack gap="lg" className="min-w-[420px] p-1">
      <TextInput
        label="Download path"
        readOnly
        value={draftSavePath}
        rightSectionPointerEvents="all"
        rightSection={
          <Tooltip withArrow label="Change download path">
            <ActionIcon
              color="violet"
              className="cursor-pointer"
              onClick={handleBrowseSavePath}
            >
              <IconDownload
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            </ActionIcon>
          </Tooltip>
        }
      />

      <Stack gap="xs">
        <Text size="sm" fw={500}>
          Theme
        </Text>
        <SegmentedControl
          fullWidth
          value={colorScheme}
          onChange={(value) => setColorScheme(value as MantineColorScheme)}
          data={[
            { label: "Device", value: "auto" },
            { label: "Dark", value: "dark" },
            { label: "Light", value: "light" },
          ]}
        />
      </Stack>

      <Stack gap="xs">
        <Switch
          label="Use proxy"
          checked={draftNetwork.mode === "proxy"}
          onChange={(e) => setMode(e.currentTarget.checked ? "proxy" : "none")}
        />
        {draftNetwork.mode === "proxy" && (
          <TextInput
            placeholder="http://host:port"
            value={draftNetwork.proxyUrl}
            onChange={(e) =>
              setDraftNetwork((prev) => ({
                ...prev,
                proxyUrl: e.currentTarget.value,
              }))
            }
          />
        )}

        <Switch
          label="Use agent (local address)"
          checked={draftNetwork.mode === "agent"}
          onChange={(e) => setMode(e.currentTarget.checked ? "agent" : "none")}
        />
        {draftNetwork.mode === "agent" && (
          <TextInput
            placeholder="e.g. 2001:db8::10"
            value={draftNetwork.localAddress}
            onChange={(e) =>
              setDraftNetwork((prev) => ({
                ...prev,
                localAddress: e.currentTarget.value,
              }))
            }
          />
        )}
      </Stack>

      <TextInput
        label="Cookies file"
        placeholder="No cookies file linked"
        readOnly
        rightSectionPointerEvents="all"
        value={draftNetwork.cookieFilePath}
        rightSection={
          draftNetwork.cookieFilePath ? (
            <Tooltip withArrow label="Unlink cookies file">
              <ActionIcon
                variant="subtle"
                color="red"
                className="cursor-pointer"
                onClick={() =>
                  setDraftNetwork((prev) => ({ ...prev, cookieFilePath: "" }))
                }
              >
                <IconX style={{ width: rem(16), height: rem(16) }} />
              </ActionIcon>
            </Tooltip>
          ) : (
            <Tooltip withArrow label="Link cookies file (.txt)">
              <ActionIcon
                color="yellow"
                className="cursor-pointer"
                onClick={handleBrowseCookies}
              >
                <IconCookie
                  style={{ width: rem(16), height: rem(16) }}
                  stroke={2.5}
                />
              </ActionIcon>
            </Tooltip>
          )
        }
      />

      <Group justify="space-between" gap="sm">
        <Button
          variant="subtle"
          color="red"
          leftSection={<IconRotateClockwise style={{ width: rem(16) }} />}
          onClick={handleResetDefaults}
        >
          Reset to defaults
        </Button>
        <Group gap="sm">
          <Button variant="default" onClick={() => context.closeModal(id)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isMissingRequiredField}>
            Save
          </Button>
        </Group>
      </Group>

      <Text size="xs" c="dimmed" ta="center">
        Version {appVersion ?? "-"}
      </Text>
    </Stack>
  );
};
