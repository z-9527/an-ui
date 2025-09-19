import { ColorPicker as AntdColorPicker } from "antd";
import type { ColorPickerProps } from "antd";

export default function ColorPicker(props: ColorPickerProps) {
  const { value = null, onChange, ...rest } = props;

  return (
    <AntdColorPicker
      {...rest}
      value={value}
      onChange={(_, hex) => {
        onChange?.(hex);
      }}
    />
  );
}
