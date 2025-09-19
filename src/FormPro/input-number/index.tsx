import { InputNumber as AntdInputNumber } from "antd";
import type { InputNumberProps } from "antd";

export default function InputNumber(props: InputNumberProps) {
  const { style, placeholder = "请输入", ...rest } = props;
  return (
    <AntdInputNumber
      style={{ width: "100%", ...style }}
      placeholder={placeholder}
      {...rest}
    />
  );
}
