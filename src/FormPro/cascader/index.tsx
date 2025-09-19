import { Cascader as AntdCascader } from "antd";
import type { CascaderProps as AntdCascaderProps } from "antd";
import { useData } from "../hooks";
import { useMemo } from "react";

export type CascaderProps = AntdCascaderProps & {
  request?: () => Promise<any[]>;
  lastValue?: boolean; // 是否只获取最后一个值
};

export function match(
  tree: any,
  value: string,
  paths: string[] = [],
  fieldNames: any,
): any {
  if (!Array.isArray(tree)) {
    return null;
  }
  const { value: valueStr = "value", children: childrenStr = "children" } =
    fieldNames;
  for (const item of tree) {
    if (item[valueStr] === value) {
      paths.unshift(item[valueStr]);
      return item;
    }
    if (item?.[childrenStr]?.length) {
      const i = match(item[childrenStr], value, paths, fieldNames);
      if (i) {
        paths.unshift(item[valueStr]);
        return i;
      }
    }
  }
  return null;
}

export default function Cascader(props: CascaderProps) {
  const {
    placeholder = "请选择",
    request,
    options,
    showSearch = true,
    lastValue = false,
    fieldNames = { label: "label", value: "value", children: "children" },
    value: propsValue,
    onChange: propsOnChange,
    ...rest
  } = props;
  const [data] = useData(request, options);

  const value = useMemo(() => {
    if (!lastValue) {
      return propsValue;
    }
    const paths: string[] = [];
    match(data, propsValue, paths, fieldNames);
    return paths;
  }, [propsValue, data, lastValue]);

  function onChange(arr: any = [], selectedOptions: any) {
    const v = lastValue ? arr[arr.length - 1] : arr;
    propsOnChange?.(v, selectedOptions);
  }

  return (
    <AntdCascader
      placeholder={placeholder}
      options={data}
      showSearch={showSearch}
      value={value}
      onChange={onChange}
      fieldNames={fieldNames}
      {...rest}
    />
  );
}
