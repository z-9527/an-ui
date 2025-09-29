import { Button, Divider, Space } from "antd";
import FilterList from "..";
import Container from "../../_utils/container";
import { getTableList } from "../../TablePro/_demo/services";
import { columns, fieldsConfig } from "./config";
import { DeleteOutlined } from "@ant-design/icons";

export default function Demo() {
  return (
    <Container>
      <div style={{ background: "#F7F7F7", padding: 16 }}>
        <FilterList
          request={(page, values) => {
            return getTableList({
              ...page,
              ...values,
            });
          }}
          fieldsConfig={fieldsConfig}
          columns={columns?.concat({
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
          })}
          batchOperations={[
            {
              onClick: () =>
                new Promise((resolve) => setTimeout(resolve, 3000)),
              children: "批量删除",
              completedAction: "refresh",
              onSuccess: () => console.log("成功"),
              icon: <DeleteOutlined />,
              confirm: {
                title: "删除消息",
                content: "确认删除选中的预警消息吗",
              },
            },
            {
              onClick: console.log,
              children: "批量删除2",
              icon: <DeleteOutlined />,
              confirm: {
                title: "删除消息",
                content: "确认删除选中的预警消息吗",
              },
            },
            {
              render(keys) {
                return (
                  <Button onClick={() => console.log(keys)}>自定义按钮</Button>
                );
              },
            },
          ]}
        />
      </div>
    </Container>
  );
}
