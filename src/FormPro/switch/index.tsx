import { Switch as AntdSwitch } from "antd";
import type { SwitchProps } from "antd";

export default function Switch(props: SwitchProps) {
  const { ...rest } = props;
  return <AntdSwitch checked={props.value} {...rest} />;
}
