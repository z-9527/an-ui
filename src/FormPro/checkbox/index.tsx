import { Checkbox as AntdCheckbox } from "antd";
import type { CheckboxProps as AntdCheckboxProps } from "antd";
import { CheckboxGroupProps } from "antd/es/checkbox/Group";
import { useData } from "../hooks";

export type CheckboxProps = AntdCheckboxProps &
  CheckboxGroupProps & {
    multiple?: boolean;
    request?: () => Promise<any[]>;
  };

export default function Checkbox(props: CheckboxProps) {
  const { multiple = true, options, request, ...rest } = props;
  const [data] = useData(request, options);

  if (multiple) {
    return <AntdCheckbox.Group options={data} {...rest} />;
  }
  return (
    <AntdCheckbox
      {...rest}
      checked={props.value}
      onChange={(event) => {
        const checked = event.target.checked;
        props.onChange?.(checked);
      }}
    />
  );
}
