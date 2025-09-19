import { Input as AntdInput } from "antd";
import type { InputProps } from "antd";
import type { TextAreaProps } from "antd/es/input/TextArea";

export default function Input(props: InputProps) {
  const { placeholder = "请输入", allowClear = true, ...rest } = props;
  return (
    <AntdInput placeholder={placeholder} allowClear={allowClear} {...rest} />
  );
}

Input.Search = function Search(props: InputProps) {
  const { placeholder = "请输入", allowClear = true, ...rest } = props;
  return (
    <AntdInput.Search
      placeholder={placeholder}
      allowClear={allowClear}
      {...rest}
    />
  );
};

Input.TextArea = function Search(props: TextAreaProps) {
  const {
    placeholder = "请输入",
    allowClear = true,
    rows = 2,
    ...rest
  } = props;
  return (
    <AntdInput.TextArea
      placeholder={placeholder}
      allowClear={allowClear}
      rows={rows}
      {...rest}
    />
  );
};
