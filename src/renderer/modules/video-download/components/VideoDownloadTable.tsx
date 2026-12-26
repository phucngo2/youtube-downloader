import { VideoDownloadTableRow } from "@renderer/modules/video-download/components";
import { filterFormatList } from "@renderer/modules/video-download/utils";
import { videoInfoAtom } from "@renderer/stores";
import { Table } from "@mantine/core";
import { useAtomValue } from "jotai";
import { useMemo } from "react";

export const VideoDownloadTable = (): React.JSX.Element => {
  const videoInfo = useAtomValue(videoInfoAtom);

  const rows = useMemo(() => {
    return filterFormatList(videoInfo?.formats || []).map((format, index) => (
      <VideoDownloadTableRow
        key={`${index} - ${format.itag}`}
        videoFormat={format}
      />
    ));
  }, [videoInfo]);

  return (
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
  );
};
