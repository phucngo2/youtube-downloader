import { SectionTitle } from "@renderer/components";
import {
  VideoPlayer,
  VideoTags,
} from "@renderer/modules/video-info/components";

export const VideoDetail = (): React.JSX.Element => {
  return (
    <div className="flex flex-col w-full gap-4">
      <SectionTitle>Video Information</SectionTitle>
      <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start w-full gap-5">
        <VideoPlayer />
        <VideoTags />
      </div>
    </div>
  );
};
