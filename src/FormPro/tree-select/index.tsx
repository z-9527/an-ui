import { TreeSelect as AntdTreeSelect } from "antd";
import type { TreeSelectProps as AntdTreeSelectProps } from "antd";
import { useData } from "../hooks";

export type TreeSelectProps = AntdTreeSelectProps & {
  request?: () => Promise<any[]>;
};

export default function TreeSelect(props: TreeSelectProps) {
  const {
    request,
    treeData,
    placeholder = "请选择",
    allowClear = true,
    styles,
    showSearch = true,
    treeNodeFilterProp = "label",
    ...rest
  } = props;
  const [data] = useData(request, treeData);
  return (
    <AntdTreeSelect
      treeData={data}
      placeholder={placeholder}
      allowClear={allowClear}
      styles={{
        popup: { root: { maxHeight: 400, overflow: "auto" } },
        ...styles,
      }}
      showSearch={showSearch}
      treeNodeFilterProp={treeNodeFilterProp}
      {...rest}
    />
  );
}
