import { FileListView } from "@an/an-ui";
import Container from "../../_utils/container";

export default function Demo() {
  const files = [
    {
      url: "https://dummyimage.com/120x120/1677ff/fff.png",
      size: 12345,
    },
    {
      url: "https://dummyimage.com/120x120/faad14/fff.png",
      size: 23456,
    },
    {
      url: "https://2da39b49-1342-4214-87dc-aa460bc4113d.mdnplay.dev/shared-assets/videos/flower.mp4",
      size: 2345678,
    },
    {
      url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
      size: 34567,
    },
  ];
  return (
    <Container>
      <div style={{ margin: "16px 0" }}>文件预览</div>
      <FileListView files={files} />
      <div style={{ margin: "16px 0" }}>图片预览</div>
      <FileListView
        files={[
          {
            url: "https://dummyimage.com/120x120/1677ff/fff.png",
            size: 12345,
          },
          {
            url: "https://dummyimage.com/120x120/faad14/fff.png",
            size: 23456,
          },
        ]}
      />
    </Container>
  );
}
