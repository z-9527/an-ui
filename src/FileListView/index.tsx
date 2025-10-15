import { FileListViewProps } from "./interface";
import { Image, Typography } from "antd";
import "./index.less";
import { useMemo, useState } from "react";
import classnames from "classnames";
import {
  fileSizeFormate,
  getFileIcon,
  getFileNameFromUrl,
  getFileType,
} from "./utils";
import { createFromIconfontCN, DownloadOutlined } from "@ant-design/icons";
import FileItem from "./file-item";

const IconFont = createFromIconfontCN({
  scriptUrl: "//at.alicdn.com/t/a/font_4192079_s3jgzlc2j8.js", // 在 iconfont.cn 上生成
});

export default function FileListView(props: FileListViewProps) {
  const {
    style,
    className,
    files,
    showDownload = true,
    type: propsType,
  } = props;
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  const fileList = useMemo(() => {
    if (!Array.isArray(files)) {
      return [];
    }
    return files.map((item) => ({
      ...item,
      src: item.url,
      name: item.name ?? getFileNameFromUrl(item.url),
      size: fileSizeFormate(item.size),
      type: getFileType(item),
      icon: getFileIcon(item),
    }));
  }, [files]);

  const type =
    propsType ||
    (fileList?.every?.((i) => i.type === "image") ? "image" : "file");

  function handleDownload(file) {
    if (props.onDownload) {
      props.onDownload?.(file);
    } else {
      window.open(file.url);
    }
  }

  return (
    <div>
      <div
        className={classnames(
          "file-list-view-wrapper",
          `file-list-${type}-wrapper`,
          className,
        )}
        style={style}
      >
        {fileList.map((item, index) => (
          <div
            key={index}
            className={classnames("file-item", `file-${type}-item`)}
            onClick={() => {
              setVisible(true);
              setCurrent(index);
            }}
          >
            {type === "file" ? (
              <>
                <IconFont className="file-icon" type={item.icon} />
                <div className="file-info">
                  <Typography.Text
                    ellipsis={{ tooltip: true }}
                    style={{
                      color: "rgba(0,0,0,0.65)",
                      fontSize: "14px",
                      fontWeight: 400,
                    }}
                  >
                    {item.name}
                  </Typography.Text>
                  {item.size && <div>{item.size}</div>}
                </div>
              </>
            ) : (
              <Image
                src={item.url}
                preview={{ visible: false }}
                width={"100%"}
                height={"100%"}
                style={{ objectFit: "cover" }}
              />
            )}
          </div>
        ))}
      </div>
      <Image.PreviewGroup
        items={fileList}
        preview={{
          visible,
          current,
          onVisibleChange: setVisible,
          onChange: setCurrent,
          className: "file-preview",
          toolbarRender: (_, info) => {
            const { current } = info;
            const node = fileList[current];
            if (node.type === "image") {
              return _;
            }
            return null;
          },
          imageRender: (_, info) => {
            const { current } = info;
            const node = fileList[current] || {};
            return (
              <>
                {showDownload && (
                  <div
                    className="ant-image-preview-close"
                    style={{ right: 100, zIndex: 999 }}
                    onClick={() => handleDownload(node)}
                  >
                    <DownloadOutlined />
                  </div>
                )}

                {node.type === "image" ? _ : <FileItem info={node} />}
              </>
            );
          },
        }}
      />
    </div>
  );
}
