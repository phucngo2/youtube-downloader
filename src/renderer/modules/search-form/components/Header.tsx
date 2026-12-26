import { SearchForm, Title } from "@renderer/modules/search-form/components";
import { Card } from "@mantine/core";

export const Header = (): React.JSX.Element => {
  return (
    <Card
      padding="lg"
      withBorder
      className="flex flex-col items-center justify-center gap-4 app-container top-container"
    >
      <Title />
      <SearchForm />
    </Card>
  );
};
