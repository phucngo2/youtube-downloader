import { Group, Stack, Text } from "@mantine/core";

interface TabItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const TabItem = ({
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
