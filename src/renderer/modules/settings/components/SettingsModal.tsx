import {
  invokeOpenDirDialog,
  invokeOpenFileDialog,
  invokeSavePathEvent,
} from "@renderer/modules/search-form/handlers";
import { DevSettings } from "./DevSettings";
import { UpdatesSettings } from "./UpdatesSettings";
import { useSavePathAtom } from "@renderer/modules/search-form/hooks";
import type {
  IAppPreferences,
  INetworkConfig,
  NetworkMode,
} from "@renderer/modules/settings/types";
import {
  appPreferencesAtom,
  searchHistoryAtom,
  settingsTabAtom,
  type SettingsTab,
} from "@renderer/stores";
import {
  AppStorage,
  DEFAULT_APP_PREFERENCES,
  DEFAULT_NETWORK_CONFIG,
} from "@renderer/utils";
import {
  DEFAULT_THEME,
  QUALITY_OPTIONS,
  SEARCH_HISTORY_LIMIT_OPTIONS,
  SEARCH_LIMIT_OPTIONS,
} from "@renderer/config";
import {
  ActionIcon,
  Button,
  Group,
  MantineColorScheme,
  NumberInput,
  rem,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  Title,
  Tooltip,
  useMantineColorScheme,
} from "@mantine/core";
import { ContextModalProps } from "@mantine/modals";
import {
  IconCloudDownload,
  IconCookie,
  IconDownload,
  IconPalette,
  IconRotateClockwise,
  IconSearch,
  IconTool,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useState } from "react";

interface TabItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const TabItem = ({
  icon,
  title,
  description,
}: TabItemProps): React.JSX.Element => (
  <Group gap="sm" wrap="nowrap" align="flex-start">
    <span className="mt-0.5 shrink-0">{icon}</span>
    <Stack gap={2} align="flex-start">
      <Text size="sm" fw={500} ta="left">
        {title}
      </Text>
      <Text size="xs" c="dimmed" ta="left">
        {description}
      </Text>
    </Stack>
  </Group>
);

const PanelHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}): React.JSX.Element => (
  <Stack gap={4} mb="md">
    <Title order={4}>{title}</Title>
    <Text size="sm" c="dimmed">
      {description}
    </Text>
  </Stack>
);

export const SettingsModal = ({
  context,
  id,
}: ContextModalProps): React.JSX.Element => {
  const [tab, setTab] = useAtom(settingsTabAtom);
  const { savePath, setSavePath } = useSavePathAtom();
  // Theme applies immediately on change
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const savedPrefs = useAtomValue(appPreferencesAtom);
  const setAppPreferences = useSetAtom(appPreferencesAtom);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);

  // Local draft; nothing is applied until Save
  const [draftSavePath, setDraftSavePath] = useState(savePath);
  const [draftNetwork, setDraftNetwork] = useState<INetworkConfig>(() =>
    AppStorage.getNetworkConfig(),
  );
  const [draftPrefs, setDraftPrefs] = useState<IAppPreferences>(savedPrefs);

  const updatePrefs = (partial: Partial<IAppPreferences>): void =>
    setDraftPrefs((prev) => ({ ...prev, ...partial }));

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
    setDraftPrefs({ ...DEFAULT_APP_PREFERENCES });
  };

  const handleSave = (): void => {
    AppStorage.setNetworkConfig(draftNetwork);
    setAppPreferences(draftPrefs);
    if (draftSavePath && draftSavePath !== savePath) {
      setSavePath(draftSavePath);
    }
    context.closeModal(id);
  };

  return (
    <div
      className="flex flex-col h-[min(600px,70vh)]"
      style={{
        // Cancel the modal body padding on the sides and bottom so borders run edge to edge
        marginInline: "calc(var(--mb-padding, var(--mantine-spacing-md)) * -1)",
        marginBottom: "calc(var(--mb-padding, var(--mantine-spacing-md)) * -1)",
      }}
    >
      <Tabs
        value={tab}
        onChange={(value) => setTab((value as SettingsTab) ?? "download")}
        orientation="vertical"
        variant="pills"
        className="flex-1 min-h-0"
        styles={{
          tab: {
            height: "auto",
            justifyContent: "flex-start",
            textAlign: "left",
            whiteSpace: "normal",
            padding: "var(--mantine-spacing-sm) 8px",
          },
        }}
      >
        <div className="w-[250px] shrink-0 min-h-0 overflow-y-auto flex flex-col border-r border-(--mantine-color-default-border) px-5 py-3">
          <Tabs.List className="flex flex-col gap-1">
            <Tabs.Tab value="download" h="auto" py="sm" px="sm">
              <TabItem
                icon={<IconDownload size={18} />}
                title="Download"
                description="Path, network and cookies"
              />
            </Tabs.Tab>
            <Tabs.Tab value="search" h="auto" py="sm" px="sm">
              <TabItem
                icon={<IconSearch size={18} />}
                title="Search"
                description="Keyword search and result limit"
              />
            </Tabs.Tab>
            <Tabs.Tab value="updates" h="auto" py="sm" px="sm">
              <TabItem
                icon={<IconCloudDownload size={18} />}
                title="Updates"
                description="Update checks"
              />
            </Tabs.Tab>
            <Tabs.Tab value="theme" h="auto" py="sm" px="sm">
              <TabItem
                icon={<IconPalette size={18} />}
                title="Theme"
                description="Appearance of the app"
              />
            </Tabs.Tab>
            {import.meta.env.DEV && (
              <Tabs.Tab value="dev" h="auto" py="sm" px="sm">
                <TabItem
                  icon={<IconTool size={18} />}
                  title="Dev Mode"
                  description="Mock downloads and previews"
                />
              </Tabs.Tab>
            )}
          </Tabs.List>
        </div>

        <div className="flex-1 min-w-0 min-h-0 overflow-y-auto flex flex-col">
          <div className="flex-1 p-5">
            <Tabs.Panel value="download">
              <PanelHeader
                title="Download"
                description="Where files are saved and how requests are routed."
              />
              <Stack gap="lg">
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
                  <Select
                    label="Default quality"
                    description="Pre-selects a format in the table"
                    allowDeselect={false}
                    data={QUALITY_OPTIONS}
                    value={draftPrefs.defaultQuality}
                    onChange={(value) =>
                      value && updatePrefs({ defaultQuality: value })
                    }
                  />
                  <NumberInput
                    label="Size cap (MB)"
                    description="Warns on formats larger than this. 0 turns the cap off."
                    min={0}
                    allowDecimal={false}
                    value={draftPrefs.sizeCapMb}
                    onChange={(value) =>
                      updatePrefs({ sizeCapMb: Number(value) || 0 })
                    }
                  />
                </Stack>

                <Stack gap="xs">
                  <Switch
                    label="Use proxy"
                    checked={draftNetwork.mode === "proxy"}
                    onChange={(e) =>
                      setMode(e.currentTarget.checked ? "proxy" : "none")
                    }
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
                    onChange={(e) =>
                      setMode(e.currentTarget.checked ? "agent" : "none")
                    }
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
                            setDraftNetwork((prev) => ({
                              ...prev,
                              cookieFilePath: "",
                            }))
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
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value="search">
              <PanelHeader
                title="Search"
                description="Keyword search and result limit."
              />
              <Stack gap="lg">
                <Switch
                  label="Search YouTube by keyword"
                  description="Search runs for keywords. Pasted links and video ids still open directly."
                  checked={draftPrefs.searchEnabled}
                  onChange={(e) =>
                    updatePrefs({ searchEnabled: e.currentTarget.checked })
                  }
                />
                <Select
                  label="Result limit"
                  description="Maximum number of videos shown per search"
                  allowDeselect={false}
                  disabled={!draftPrefs.searchEnabled}
                  data={SEARCH_LIMIT_OPTIONS}
                  value={String(draftPrefs.searchResultLimit)}
                  onChange={(value) =>
                    value && updatePrefs({ searchResultLimit: Number(value) })
                  }
                />
                <Switch
                  label="Save search history"
                  description="Keeps your recent keyword searches and suggests them in the search bar."
                  disabled={!draftPrefs.searchEnabled}
                  checked={draftPrefs.searchHistoryEnabled}
                  onChange={(e) =>
                    updatePrefs({
                      searchHistoryEnabled: e.currentTarget.checked,
                    })
                  }
                />
                <Select
                  label="History size"
                  description="Maximum number of saved searches"
                  allowDeselect={false}
                  disabled={
                    !draftPrefs.searchEnabled ||
                    !draftPrefs.searchHistoryEnabled
                  }
                  data={SEARCH_HISTORY_LIMIT_OPTIONS}
                  value={String(draftPrefs.searchHistoryLimit)}
                  onChange={(value) =>
                    value && updatePrefs({ searchHistoryLimit: Number(value) })
                  }
                />
                <Group justify="space-between" wrap="nowrap">
                  <Text size="sm" c="dimmed">
                    {searchHistory.length} saved{" "}
                    {searchHistory.length === 1 ? "search" : "searches"}
                  </Text>
                  <Button
                    variant="default"
                    size="xs"
                    leftSection={<IconTrash size={14} />}
                    disabled={searchHistory.length === 0}
                    onClick={() => setSearchHistory([])}
                  >
                    Clear history
                  </Button>
                </Group>
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value="updates">
              <PanelHeader
                title="Updates"
                description="Keep ytdl and the app up to date. Both are off by default."
              />
              <UpdatesSettings prefs={draftPrefs} onChange={updatePrefs} />
            </Tabs.Panel>

            <Tabs.Panel value="theme">
              <PanelHeader
                title="Theme"
                description="Choose how the app looks. Applies immediately."
              />
              <SegmentedControl
                fullWidth
                value={colorScheme}
                onChange={(value) =>
                  setColorScheme(value as MantineColorScheme)
                }
                data={[
                  { label: "Device", value: "auto" },
                  { label: "Dark", value: "dark" },
                  { label: "Light", value: "light" },
                ]}
              />
            </Tabs.Panel>

            {import.meta.env.DEV && (
              <Tabs.Panel value="dev">
                <PanelHeader
                  title="Dev Mode"
                  description="Test the UI without running the backend."
                />
                <DevSettings />
              </Tabs.Panel>
            )}
          </div>
        </div>
      </Tabs>

      <Group
        justify="space-between"
        gap="sm"
        px="lg"
        py="md"
        className="shrink-0 border-t border-(--mantine-color-default-border)"
      >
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
    </div>
  );
};
