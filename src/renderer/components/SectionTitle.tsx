import { Title } from "@mantine/core";

interface Props {
  children: React.ReactNode;
}

export const SectionTitle: React.FC<Props> = ({ children }) => {
  return (
    <Title order={5} c="dimmed" tt="uppercase" lts="0.08em" fw={600}>
      🌠 {children}
    </Title>
  );
};
