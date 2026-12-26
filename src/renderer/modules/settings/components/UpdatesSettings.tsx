import {
  invokeCheckAppUpdateEvent,
  invokeUpdateYtdlEvent,
  invokeYtdlStatusEvent,
} from "@renderer/modules/settings/handlers";
import type { IAppPreferences } from "@renderer/modules/settings/types";
import { useAppVersionQuery } from "@renderer/modules/settings/queries";
import { appUpdateAtom } from "@renderer/stores";
import { Alert, Button, Group, Stack, Switch, Text } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSetAtom } from "jotai";

interface Props {
  prefs: IAppPreferences;
  onChange: (partial: Partial<IAppPreferences>) => void;
}

export const UpdatesSettings = ({
  prefs,
  onChange,
}: Props): React.JSX.Element => {
  const queryClient = useQueryClient();
  const setAppUpdate = useSetAtom(appUpdateAtom);
  const { data: appVersion } = useAppVersionQuery();

  const { data: ytdlStatus } = useQuery({
    queryKey: ["ytdl-status"],
    queryFn: invokeYtdlStatusEvent,
  });

  const ytdlUpdate = useMutation({
    mutationFn: invokeUpdateYtdlEvent,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["ytdl-status"] }),
  });

  const appCheck = useMutation({
    mutationFn: () => invokeCheckAppUpdateEvent(false),
    onSuccess: setAppUpdate,
  });

  const ytdlVersion = ytdlStatus?.runtimeVersion ?? ytdlStatus?.bundledVersion;

  return (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text fw={500}>yt-dlp core (ytdl)</Text>
        <Switch
          label="Update ytdl automatically on startup"
          description="Installs the latest ytdl into the app data folder. The bundled version is used if the update fails."
          checked={prefs.ytdlAutoUpdate}
          onChange={(e) =>
            onChange({ ytdlAutoUpdate: e.currentTarget.checked })
          }
        />
        <Group justify="space-between" wrap="nowrap">
          <Text size="sm" c="dimmed">
            Current version: {ytdlVersion ?? "-"}
          </Text>
          <Button
            variant="default"
            size="xs"
            leftSection={<IconRefresh size={14} />}
            loading={ytdlUpdate.isPending}
            onClick={() => ytdlUpdate.mutate()}
          >
            Update now
          </Button>
        </Group>
        {ytdlUpdate.data?.error && (
          <Alert color="red" variant="light">
            {ytdlUpdate.data.error}
          </Alert>
        )}
      </Stack>

      <Stack gap="xs">
        <Text fw={500}>App updates</Text>
        <Switch
          label="Check for app updates on startup"
          checked={prefs.appUpdateCheck}
          onChange={(e) =>
            onChange({ appUpdateCheck: e.currentTarget.checked })
          }
        />
        <Switch
          label="Open the release page automatically when an update is found"
          disabled={!prefs.appUpdateCheck}
          checked={prefs.appAutoUpdate}
          onChange={(e) => onChange({ appAutoUpdate: e.currentTarget.checked })}
        />
        <Group justify="space-between" wrap="nowrap">
          <Stack gap={2}>
            <Text size="sm" c="dimmed">
              Current version: {appVersion ?? "-"}
            </Text>
            <Text size="sm" c="dimmed">
              {appCheck.isError
                ? "Could not check for updates"
                : appCheck.data
                  ? appCheck.data.updateAvailable
                    ? `Version ${appCheck.data.latestVersion} is available`
                    : "You are up to date"
                  : "Not checked yet"}
            </Text>
          </Stack>
          <Button
            variant="default"
            size="xs"
            leftSection={<IconRefresh size={14} />}
            loading={appCheck.isPending}
            onClick={() => appCheck.mutate()}
          >
            Check now
          </Button>
        </Group>
      </Stack>
    </Stack>
  );
};
