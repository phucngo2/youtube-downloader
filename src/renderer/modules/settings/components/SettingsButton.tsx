import { ActionIcon, Group, rem, Text, Tooltip } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconSettings } from "@tabler/icons-react";

export const SettingsButton = (): React.JSX.Element => {
  const openSettings = (): string =>
    modals.openContextModal({
      modal: "settingsModal",
      title: (
        <Group gap="xs">
          <IconSettings style={{ width: rem(18), height: rem(18) }} />
          <Text fw={600}>Settings</Text>
        </Group>
      ),
      centered: true,
      size: "xl",
      innerProps: {},
      styles: {
        header: {
          borderBottom: "1px solid var(--mantine-color-default-border)",
          paddingInline: "var(--mantine-spacing-lg)",
        },
      },
    });

  return (
    <Tooltip withArrow label="Settings">
      <ActionIcon
        variant="default"
        // Same height as the default TextInput (--input-height-sm)
        size="calc(2.25rem * var(--mantine-scale))"
        className="cursor-pointer"
        aria-label="Open settings"
        onClick={openSettings}
      >
        <IconSettings style={{ width: rem(18), height: rem(18) }} stroke={2} />
      </ActionIcon>
    </Tooltip>
  );
};
