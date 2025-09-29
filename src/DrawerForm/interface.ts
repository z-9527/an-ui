import { DrawerProProps } from "@/DrawerPro/interface";
import { FormProProps } from "@/FormPro";

export interface DrawerFormProps {
  trigger?: React.ReactElement;
  drawerProps?: DrawerProProps;
  formProps?: Omit<FormProProps, "fieldsConfig">;
  title?: DrawerProProps["title"] | ((values: any) => React.ReactNode); // 函数式主要是为了渲染新增/编辑弹窗title
  width?: DrawerProProps["width"];
  fieldsConfig: FormProProps["fieldsConfig"];
  open?: DrawerProProps["open"];
  footer?: DrawerProProps["footer"];
  layout?: FormProProps["layout"];
  labelCol?: FormProProps["labelCol"];
  wrapperCol?: FormProProps["wrapperCol"];
  cols?: FormProProps["cols"];
  initialValues?: FormProProps["initialValues"];
  onOk?: (values: any, editValues?: any) => Promise<any> | unknown;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
}

export interface DrawerFormRef {
  open: (values?: any | (() => Promise<any>)) => void;
  close: () => void;
  setOpen: (open: boolean) => void;
  form: FormProProps["form"];
}
