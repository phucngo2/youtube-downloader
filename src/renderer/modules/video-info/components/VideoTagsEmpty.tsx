import { Paper, Text } from "@mantine/core";

export const VideoTagsEmpty = (): React.JSX.Element => {
  return (
    <Paper p="md" className="flex flex-col min-w-0">
      <Text size="sm" c="dimmed" ta="center">
        No tag found... 🥲
      </Text>
    </Paper>
  );
};
