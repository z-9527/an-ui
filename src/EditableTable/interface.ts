import React from "react";
import { FormFieldConfig, FormProProps } from "../FormPro";
import { FormInstance, TableColumnType, TableProps } from "antd";

export interface EditableTableRef {
  form: FormInstance;
  onAdd: (position?: AddPosition, row?: any) => void;
  onDelete: (key: string) => void;
  onCopy: (key: string, position?: AddPosition, row?: any) => void;
}

export type EditableTableColumnType = Omit<TableColumnType<any>, "render"> &
  FormFieldConfig & {
    render?: (
      value: any,
      record: any,
      index: number,
      action: EditableTableRef,
    ) => React.ReactNode;
  };

export type AddPosition = "top" | "bottom";

export interface EditableTableProps {
  value?: any[];
  onChange?: (value: any[]) => void;
  columns?: EditableTableColumnType[];
  tableProps?: TableProps<any>;
  formProps?: FormProProps;
  addText?: React.ReactNode;
  maxLength?: number; // 最大行数
}
