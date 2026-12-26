import { SearchForm, Title } from "@renderer/modules/search-form/components";
import { SettingsButton } from "@renderer/modules/settings/components";
import { Card } from "@mantine/core";

export const Header = (): React.JSX.Element => {
  return (
    <Card padding="lg" className="flex flex-col gap-5">
      <div className="flex flex-row items-center justify-between gap-4">
        <Title />
        <SettingsButton />
      </div>
      <SearchForm />
    </Card>
  );
};
