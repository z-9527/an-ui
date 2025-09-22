import type {
  FormItemProps,
  FormProps,
  RowProps,
  ColProps,
  InputProps,
  InputNumberProps,
  SwitchProps,
  ColorPickerProps,
  ButtonProps,
} from "antd";
import { SelectProps } from "./select";
import { CascaderProps } from "./cascader";
import { CheckboxProps } from "./checkbox";
import { DatePickerProps } from "./date-picker";
import { RadioProps } from "./radio";
import { TreeSelectProps } from "./tree-select";
import { UploadProps } from "./upload";
import { TextAreaProps } from "antd/es/input";
import { TimePickerProps } from "./time-picker";
import { AutoCompleteProps } from "./auto-complete";

export interface FormProProps extends FormProps {
  cols?: ColProps;
  gutter?: RowProps["gutter"];
  fieldsConfig: FormFieldConfig[];
  fieldComponents?: Record<string, React.FC>;
  formExtra?: any; // 额外传给组件的参数
}

export type FormFieldConfig = Omit<
  FormItemProps,
  "required" | "children" | "label"
> & {
  label?:
    | React.ReactNode
    | ((values: any, formExtra: any, index?: number) => React.ReactNode); // 主要为了支持repeat
  cols?: ColProps;
  fieldComponents?: Record<string, React.FC>;
  gutter?: RowProps["gutter"];
  hide?: boolean | ((values: any, formExtra: any) => boolean); // 是否隐藏（不渲染）
  readonly?: boolean | ((values: any, formExtra: any) => boolean); // 是否只读
  disabled?: boolean | ((values: any, formExtra: any) => boolean); // 是否禁用
  required?: boolean | ((values: any, formExtra: any) => boolean); // 是否必填
} & (
    | {
        type?: "input" | "search";
        templateOptions?:
          | InputProps
          | ((values: any, formExtra: any) => InputProps);
      }
    | {
        type: "textarea";
        templateOptions?: TextAreaProps | (() => TextAreaProps);
      }
    | {
        type: "select";
        templateOptions?:
          | SelectProps
          | ((values: any, formExtra: any) => SelectProps);
      }
    | {
        type: "cascader";
        templateOptions?:
          | CascaderProps
          | ((values: any, formExtra: any) => CascaderProps);
      }
    | {
        type: "checkbox";
        templateOptions?:
          | CheckboxProps
          | ((values: any, formExtra: any) => CheckboxProps);
      }
    | {
        type: "inputNumber";
        templateOptions?:
          | InputNumberProps
          | ((values: any, formExtra: any) => InputNumberProps);
      }
    | {
        type: "date";
        templateOptions?:
          | DatePickerProps
          | ((values: any, formExtra: any) => DatePickerProps);
      }
    | {
        type: "radio";
        templateOptions?:
          | RadioProps
          | ((values: any, formExtra: any) => RadioProps);
      }
    | {
        type: "switch";
        templateOptions?:
          | SwitchProps
          | ((values: any, formExtra: any) => SwitchProps);
      }
    | {
        type: "time";
        templateOptions?:
          | TimePickerProps
          | ((values: any, formExtra: any) => TimePickerProps);
      }
    | {
        type: "treeSelect";
        templateOptions?:
          | TreeSelectProps
          | ((values: any, formExtra: any) => TreeSelectProps);
      }
    | {
        type: "color";
        templateOptions?:
          | ColorPickerProps
          | ((values: any, formExtra: any) => ColorPickerProps);
      }
    | {
        type: "upload";
        templateOptions?:
          | UploadProps
          | ((values: any, formExtra: any) => UploadProps);
      }
    | {
        type: "autoComplete";
        templateOptions?:
          | AutoCompleteProps
          | ((values: any, formExtra: any) => AutoCompleteProps);
      }
    | { type: "custom"; templateOptions?: { children?: React.ReactNode } }
    | {
        type: "group";
        title?: React.ReactNode;
        children?: FormFieldConfig[]; // 子字段配置
        childrenCols?: ColProps;
      }
    | {
        type: "repeat";
        children?: FormFieldConfig[]; // 子字段配置
        childrenCols?: ColProps;
        title?: React.ReactNode | ((index: number) => React.ReactNode);
        maxLength?: number; // 最大重复数量，数量超过后隐藏新增按钮
        minLength?: number; // 最小重复数量，数量小于后隐藏删除按钮
        addButtonProps?: ButtonProps; // 新增按钮配置
      }
  );
