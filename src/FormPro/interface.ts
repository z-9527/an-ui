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
  readOnly?: boolean;
}

export type RelativeParams = [values: any, formExtra: any, index: number];

export type FormFieldConfig = Omit<
  FormItemProps,
  "required" | "children" | "label"
> & {
  cols?: ColProps;
  fieldComponents?: Record<string, React.FC>;
  gutter?: RowProps["gutter"];
  label?: React.ReactNode | ((...args: RelativeParams) => React.ReactNode); // 主要为了支持repeat
  hide?: boolean | ((...args: RelativeParams) => boolean); // 是否隐藏（不渲染）
  readOnly?: boolean | ((...args: RelativeParams) => boolean); // 是否只读
  disabled?: boolean | ((...args: RelativeParams) => boolean); // 是否禁用
  required?: boolean | ((...args: RelativeParams) => boolean); // 是否必填
} & (
    | {
        type?: "input" | "search";
        templateOptions?:
          | InputProps
          | ((...args: RelativeParams) => InputProps);
      }
    | {
        type: "textarea";
        templateOptions?:
          | TextAreaProps
          | ((...args: RelativeParams) => TextAreaProps);
      }
    | {
        type: "select";
        templateOptions?:
          | SelectProps
          | ((...args: RelativeParams) => SelectProps);
      }
    | {
        type: "cascader";
        templateOptions?:
          | CascaderProps
          | ((...args: RelativeParams) => CascaderProps);
      }
    | {
        type: "checkbox";
        templateOptions?:
          | CheckboxProps
          | ((...args: RelativeParams) => CheckboxProps);
      }
    | {
        type: "inputNumber";
        templateOptions?:
          | InputNumberProps
          | ((...args: RelativeParams) => InputNumberProps);
      }
    | {
        type: "date";
        templateOptions?:
          | DatePickerProps
          | ((...args: RelativeParams) => DatePickerProps);
      }
    | {
        type: "radio";
        templateOptions?:
          | RadioProps
          | ((...args: RelativeParams) => RadioProps);
      }
    | {
        type: "switch";
        templateOptions?:
          | SwitchProps
          | ((...args: RelativeParams) => SwitchProps);
      }
    | {
        type: "time";
        templateOptions?:
          | TimePickerProps
          | ((...args: RelativeParams) => TimePickerProps);
      }
    | {
        type: "treeSelect";
        templateOptions?:
          | TreeSelectProps
          | ((...args: RelativeParams) => TreeSelectProps);
      }
    | {
        type: "color";
        templateOptions?:
          | ColorPickerProps
          | ((...args: RelativeParams) => ColorPickerProps);
      }
    | {
        type: "upload";
        templateOptions?:
          | UploadProps
          | ((...args: RelativeParams) => UploadProps);
      }
    | {
        type: "autoComplete";
        templateOptions?:
          | AutoCompleteProps
          | ((...args: RelativeParams) => AutoCompleteProps);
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
