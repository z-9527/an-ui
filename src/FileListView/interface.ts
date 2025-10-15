export type File = {
  name?: string;
  url: string;
  size?: number; // bytes
  [key: string]: any;
};

export interface FileListViewProps {
  className?: string;
  style?: React.CSSProperties;
  files?: File[];
  type?: "image" | "file"; // 图片风格 or 文件风格
  showDownload?: boolean;
  onDownload?: (file: File) => void;
}
