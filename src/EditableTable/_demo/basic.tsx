import { EditableTable, EditableTableColumnType } from "@an/an-ui";
import Container from "../../_utils/container";
import { Button, Divider, Space } from "antd";
import { useState } from "react";

export default function Demo() {
  const [value, setValue] = useState<any[]>([
    { address: "中国中国中国中国中国中国中国中国中国中国中国中国中国中国" },
  ]);
  console.log("value: ", value);
  const columns: EditableTableColumnType[] = [
    {
      title: "姓名",
      dataIndex: "name",
      width: 150,
      type: "input",
      required: true,
      initialValue: "",
    },
    {
      title: "性别",
      dataIndex: "gender",
      width: 150,
      type: "radio",
      templateOptions: {
        options: [
          { label: "男", value: "male" },
          { label: "女", value: "female" },
        ],
      },
      required: true,
      initialValue: "male",
    },

    {
      title: "出生日期",
      dataIndex: "birthday",
      width: 180,
      type: "date",
      initialValue: "",
    },
    {
      title: "地址",
      dataIndex: "address",
      width: 150,
      initialValue: "666",
      ellipsis: true,
    },
    {
      title: "状态",
      dataIndex: "status",
      width: 150,
      type: "select",
      templateOptions: {
        options: [
          { label: "启用", value: "active" },
          { label: "禁用", value: "inactive" },
        ],
      },
      initialValue: "active",
    },
    {
      title: "操作",
      dataIndex: "action",
      width: 150,
      fixed: "right",
      render(value, record, index, { onDelete, onCopy }) {
        return (
          <Space split={<Divider type="vertical" />}>
            <Button
              type="link"
              danger
              style={{ padding: 0 }}
              onClick={() => onDelete(record.key)}
            >
              移除
            </Button>
            <Button
              type="link"
              style={{ padding: 0 }}
              onClick={() => onCopy(record.key)}
            >
              复制
            </Button>
          </Space>
        );
      },
    },
  ];
  return (
    <Container>
      <EditableTable columns={columns} value={value} onChange={setValue} />
    </Container>
  );
}
