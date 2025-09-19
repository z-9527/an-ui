import type { TableProps, TableColumnType } from "antd";

export type TableColumnProType<T> = Omit<TableColumnType<T>, "ellipsis"> & {
  date?: boolean | string;
  message?: React.ReactNode;
  format?: (value: any, record: T, index: number) => string;
  ellipsis?: boolean | { showTitle?: boolean; rows?: number };
};

type TableOnChangeParams = Parameters<NonNullable<TableProps<any>["onChange"]>>;
export type TableParams = {
  pagination?: TableOnChangeParams[0];
  filters?: TableOnChangeParams[1];
  sorter?: TableOnChangeParams[2];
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
    pagination: {
      current?: number;
      pageSize?: number;
      begin?: number;
    },
    filters: TableParams["filters"],
    sorter: TableParams["sorter"],
  ) => Promise<{ data: any[]; total: number } | any[]>;
}

export interface TableProRef {
  reload: () => void;
  refresh: () => void;
}
