import { Upload as AntdUpload, Button } from "antd";
import type { UploadProps as AntdUploadProps } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";

export type UploadProps = AntdUploadProps & {
  uploadText?: string;
};

export default function Upload(props: UploadProps) {
  const {
    uploadText = "上传",
    listType = "text",
    value = [],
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
      fileList={value}
      onChange={onUploadChange}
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
