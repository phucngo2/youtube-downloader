import { VideoDownloadTableRow } from "@renderer/modules/video-download/components";
import {
  analyzePresets,
  filterFormatList,
} from "@renderer/modules/video-download/utils";
import { appPreferencesAtom, videoInfoAtom } from "@renderer/stores";
import { Box, Table } from "@mantine/core";
import { useAtomValue } from "jotai";
import { useMemo } from "react";

export const VideoDownloadTable = (): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);
  const prefs = useAtomValue(appPreferencesAtom);

  const rows = useMemo(() => {
    const formats = filterFormatList(videoInfo?.formats || []);
    const { presetItag, overCapItags } = analyzePresets(formats, prefs);
    return formats.map((format, index) => (
      <VideoDownloadTableRow
        key={`${index} - ${format.itag}`}
        videoFormat={format}
        isPreset={format.itag === presetItag}
        overCap={overCapItags.has(format.itag)}
      />
    ));
  }, [videoInfo, prefs]);

  return (
    <Box bdrs="md" style={{ overflow: "hidden" }}>
      <Table
        striped
        highlightOnHover
        verticalSpacing="sm"
        horizontalSpacing="md"
        withRowBorders={false}
        stripedColor="var(--table-stripe)"
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Quality</Table.Th>
            <Table.Th ta="center">Original Size</Table.Th>
            <Table.Th ta="center">Original Container</Table.Th>
            <Table.Th ta="center">Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Box>
  );
};
