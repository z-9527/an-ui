import { Button, Divider, Space } from "antd";
import Container from "../../_utils/container";
import { getTableList } from "../../TablePro/_demo/services";
import { columns, fieldsConfig } from "./config";
import { FilterList } from "@an/an-ui";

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
        />
      </div>
    </Container>
  );
}
