import { Button, Divider, Space } from "antd";
import TablePro, { TableProProps } from "../index";
import * as services from "./services";
import { useRef } from "react";
import { TableProRef } from "../interface";
import Container from "../../_utils/container";

export default function Demo() {
  const tableRef = useRef<TableProRef>(null);
  const columns: TableProProps<any>["columns"] = [
    {
      title: "序号",
      dataIndex: "number",
      width: 150,
    },
    {
      title: "价格",
      dataIndex: "price",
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
    {
      title: "操作",
      dataIndex: "action",
      width: 130,
      fixed: "right",
      render: () => (
        <Space split={<Divider type="vertical" />}>
          <Button style={{ padding: 0 }} type="link">
            编辑
          </Button>
          <Button style={{ padding: 0 }} type="link">
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Container>
      <TablePro
        ref={tableRef}
        title={"表格标题"}
        columns={columns}
        toolBarRender={() => (
          <Space>
            <Button type="primary" onClick={() => tableRef?.current?.refresh()}>
              refresh
            </Button>
            <Button onClick={() => tableRef?.current?.reload()}>reload</Button>
          </Space>
        )}
        request={(param) => {
          console.log("param: ", param);
          return services.getTableList(param);
        }}
      />
    </Container>
  );
}
