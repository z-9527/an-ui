import { AutoComplete as AntdAutoComplete } from "antd";
import type { AutoCompleteProps as AntdAutoCompleteProps } from "antd";
import { useEffect, useState } from "react";

export type AutoCompleteProps = AntdAutoCompleteProps & {
  onSearch?: (
    value: string,
  ) =>
    | Promise<AntdAutoCompleteProps["options"]>
    | AntdAutoCompleteProps["options"];
};

export default function AutoComplete(props: AutoCompleteProps) {
  const {
    allowClear = true,
    placeholder = "请输入或选择",
    options: propsOptions,
    onSearch: propsOnSearch,
    ...rest
  } = props;

  const [options, setOptions] =
    useState<AntdAutoCompleteProps["options"]>(propsOptions);

  useEffect(() => {
    if (Array.isArray(propsOptions)) {
      setOptions(propsOptions);
    }
  }, [propsOptions]);

  async function onSearch(text: string) {
    const res = await propsOnSearch?.(text);
    if (Array.isArray(res)) {
      setOptions(res);
    }
  }

  return (
    <AntdAutoComplete
      allowClear={allowClear}
      placeholder={placeholder}
      options={options}
      onSearch={onSearch}
      {...rest}
    />
  );
}
