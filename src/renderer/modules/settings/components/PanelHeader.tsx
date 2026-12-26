import { Stack, Text, Title } from "@mantine/core";

interface PanelHeaderProps {
  title: string;
  description: string;
}

export const PanelHeader = ({
  title,
  description,
}: PanelHeaderProps): React.JSX.Element => (
  <Stack gap={4} mb="md">
    <Title order={4}>{title}</Title>
    <Text size="sm" c="dimmed">
      {description}
    </Text>
  </Stack>
);
