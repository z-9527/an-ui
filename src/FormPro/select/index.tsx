import { Select as AntdSelect } from "antd";
import type { SelectProps as AntdSelectProps } from "antd";
import { useData } from "../hooks";

export type SelectProps = AntdSelectProps & {
  request?: () => Promise<any[]>;
};

export default function Select(props: SelectProps) {
  const {
    allowClear = true,
    placeholder = "请选择",
    showSearch = true,
    optionFilterProp = "label",
    request,
    options,
    ...rest
  } = props;
  const [data] = useData(request, options);

  return (
    <AntdSelect
      allowClear={allowClear}
      placeholder={placeholder}
      showSearch={showSearch}
      optionFilterProp={optionFilterProp}
      options={data}
      {...rest}
    />
  );
}
