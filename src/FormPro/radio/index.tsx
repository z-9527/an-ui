import { Radio as AntdRadio } from "antd";
import type { RadioProps as AntdRadioProps, RadioGroupProps } from "antd";
import { useData } from "../hooks";

export type RadioProps = AntdRadioProps &
  RadioGroupProps & {
    mode?: "button" | "multiple" | "single";
    request?: () => Promise<any[]>;
  };

export default function Radio(props: RadioProps) {
  const { mode = "multiple", request, options, optionType, ...rest } = props;
  const [data] = useData(request, options);
  if (mode === "multiple" || mode === "button") {
    return <AntdRadio.Group options={data} optionType={optionType} {...rest} />;
  }
  return (
    <AntdRadio
      {...rest}
      checked={props.value}
      onChange={(event) => {
        const checked = event.target.checked;
        // note:适配表单
        props.onChange?.(checked);
      }}
    />
  );
}
