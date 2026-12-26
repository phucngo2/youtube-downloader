import {
  EmptyCard,
  SearchResults,
  VideoInfoCard,
} from "@renderer/modules/video-info/components";
import { searchResultsAtom, videoInfoAtom } from "@renderer/stores";
import { useAtomValue } from "jotai";

export const VideoInfo = (): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);
  const searchResults = useAtomValue(searchResultsAtom);

  if (!videoInfo && searchResults) {
    return <SearchResults />;
  }

  if (!videoInfo) {
    return <EmptyCard />;
  }

  return <VideoInfoCard />;
};
