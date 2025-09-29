import { ButtonProps, ModalFuncProps } from "antd";
import { ReactNode } from "react";
import { FilterFormProps } from "../FilterForm/interface";
import { TableProProps } from "../TablePro";

type batchButtonProps = ButtonProps & {
  confirm?: ModalFuncProps;
  completedAction?: "reload" | "refresh"; // 动作完成后是刷新当前页，还是回到第一页
  render?: (keys: React.Key[], item: any) => ReactNode; // 自定义按钮
  onSuccess?: (keys: React.Key[], item: any) => void; // 成功后的回调
};

export interface FilterListProps {
  className?: string;
  style?: React.CSSProperties;
  formProps?: Omit<FilterFormProps, "fieldsConfig">;
  tableProps?: TableProProps<object>;
  fieldsConfig: FilterFormProps["fieldsConfig"];
  formValues?: Record<string, any>; // 异步初始值
  rowKey?: TableProProps<object>["rowKey"];
  columns: TableProProps<object>["columns"];
  frontPagination?: boolean;
  manual?: boolean; // 是否手动请求
  batchOperations?: batchButtonProps[]; // 批量操作配置
  toolBarRender?: TableProProps<object>["toolBarRender"];
  request: (page: any, values: any) => Promise<any>;
  onClear?: FilterFormProps["onClear"];
  onSearch?: FilterFormProps["onSearch"];
}
