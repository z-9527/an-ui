import { Upload as AntdUpload, Button } from "antd";
import type { UploadProps as AntdUploadProps } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";

export type UploadProps = AntdUploadProps & {
  uploadText?: string;
};

function getCookie(name: string) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]*)"));
  if (match) return match[2];
}

export default function Upload(props: UploadProps) {
  const {
    uploadText = "上传",
    listType = "text",
    maxCount = Infinity,
    value = [],
    headers,
    onChange,
    ...rest
  } = props;

  function onUploadChange(info: any) {
    const { fileList } = info;
    onChange?.(
      fileList.map((item: any) => ({ ...item?.response?.data, ...item })),
    );
  }

  return (
    <AntdUpload
      listType={listType}
      maxCount={maxCount}
      fileList={value}
      onChange={onUploadChange}
      headers={{ hcsrf: getCookie("ccsrf"), ...headers }}
      {...rest}
    >
      {["text", "picture"].includes(listType) && (
        <Button icon={<UploadOutlined />}>{uploadText}</Button>
      )}
      {["picture-card", "picture-circle"].includes(listType) && (
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>{uploadText}</div>
        </div>
      )}
    </AntdUpload>
  );
}
