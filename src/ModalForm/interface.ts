import { ModalProps } from "antd";
import { FormProProps } from "../FormPro";

export interface ModalFormProps {
  trigger?: React.ReactElement;
  modalProps?: ModalProps;
  formProps?: Omit<FormProProps, "fieldsConfig">;
  title?: ModalProps["title"] | ((values: any) => React.ReactNode); // 函数式主要是为了渲染新增/编辑弹窗title
  width?: ModalProps["width"];
  fieldsConfig: FormProProps["fieldsConfig"];
  open?: ModalProps["open"];
  footer?: ModalProps["footer"];
  layout?: FormProProps["layout"];
  labelCol?: FormProProps["labelCol"];
  wrapperCol?: FormProProps["wrapperCol"];
  cols?: FormProProps["cols"];
  initialValues?: FormProProps["initialValues"];
  onOk?: (values: any, editValues?: any) => Promise<any> | unknown;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => unknown;
}

export interface ModalFormRef {
  open: (values?: any | (() => Promise<any>)) => void;
  close: () => void;
  setOpen: (open: boolean) => void;
  form: FormProProps["form"];
}
