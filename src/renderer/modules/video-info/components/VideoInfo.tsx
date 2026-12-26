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

  // An open video takes precedence; results stay in state so the user can go back
  if (videoInfo) {
    return <VideoInfoCard />;
  }

  if (searchResults) {
    return <SearchResults />;
  }

  return <EmptyCard />;
};
