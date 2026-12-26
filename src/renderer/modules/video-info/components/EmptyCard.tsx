import ImgYouDeer from "@renderer/static/you-deer.jpg";
import { Card } from "@mantine/core";

export const EmptyCard = (): React.JSX.Element => {
  return (
    <Card
      padding="lg"
      withBorder
      className="flex items-center justify-center flex-1 gap-2 scrollbar-stable bottom-container"
      style={{ overflowY: "auto" }}
    >
      <img src={ImgYouDeer} className="rounded-lg w-80" />
      <div className="text-lg font-semibold">Nothing found here... 🦌</div>
    </Card>
  );
};
