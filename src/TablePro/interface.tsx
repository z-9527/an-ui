import type { TableProps, TableColumnType } from "antd";

export type TableColumnProType<T> = Omit<TableColumnType<T>, "ellipsis"> & {
  date?: boolean | string;
  message?: React.ReactNode;
  format?: (value: any, record: T, index: number) => string;
  ellipsis?: boolean | { showTitle?: boolean; rows?: number };
};

export type RequestParams = {
  current?: number;
  begin?: number;
  length?: number;
  filters?: any;
  sorter?: any;
};

export interface TableProProps<RecordType>
  extends Omit<TableProps<RecordType>, "columns" | "title"> {
  className?: string;
  style?: React.CSSProperties;
  title?: React.ReactNode;
  frontPagination?: boolean; // 是否前端分页
  columns?: TableColumnProType<RecordType>[];
  showSetting?: boolean; //是否显示setting按钮
  cacheKey?: string; // 列操作缓存key
  emptyColumnValue?: React.ReactNode;
  toolBarRender?: () => React.ReactNode;
  request?: (
    params?: RequestParams,
  ) => Promise<{ data: any[]; count: number } | any[]>;
}
