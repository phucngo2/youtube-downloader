import ImgYouDeer from "@renderer/static/you-deer.jpg";
import { Card } from "@mantine/core";

export const EmptyCard = (): React.JSX.Element => {
  return (
    <Card
      padding="lg"
      withBorder
      className="flex flex-col items-center justify-center flex-1 min-h-0 gap-2 scrollbar-stable"
      style={{ overflowY: "auto" }}
    >
      <img src={ImgYouDeer} className="rounded-lg w-80" />
      <div className="text-lg font-semibold">Nothing found here... 🦌</div>
    </Card>
  );
};
