import { Button, Divider, Space } from "antd";
import TablePro, { TableProProps } from "../index";
import * as services from "./services";

export default function Demo() {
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
    <div>
      <TablePro
        title={"表格标题"}
        columns={columns}
        request={(param) =>
          services.getTableList(param).then((res) => {
            console.log("res: ", res);
            return res;
          })
        }
      />
    </div>
  );
}
