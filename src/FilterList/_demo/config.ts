import { FormFieldConfig } from "../../FormPro";
import { TableProProps } from "../../TablePro";

export const fieldsConfig: FormFieldConfig[] = [
  { name: "input", label: "名称", type: "input" },
  { name: "input2", label: "名称2", type: "input" },
  { name: "input3", label: "名称3", type: "input" },
  { name: "input4", label: "名称4", type: "input" },
  { name: "input5", label: "名称5", type: "input" },
  { name: "input6", label: "名称5", type: "input" },
  { name: "input7", label: "名称5", type: "input" },
  { name: "input8", label: "名称5", type: "input" },
  { name: "input9", label: "名称5", type: "input" },
];
export const columns: TableProProps<any>["columns"] = [
  {
    title: "序号",
    dataIndex: "number",
    width: 150,
  },
  {
    title: "ip",
    dataIndex: "ip",
    width: 150,
  },
  {
    title: "标题",
    dataIndex: "title",
    width: 150,
  },
  {
    title: "城市",
    dataIndex: "city",
    width: 150,
  },
  {
    title: "名称",
    dataIndex: "name",
    width: 150,
  },
  {
    title: "备注",
    dataIndex: "remark",
    message: "ceshi",
    width: 150,
  },
  {
    title: "日期",
    dataIndex: "time",
    date: true,
  },
];
