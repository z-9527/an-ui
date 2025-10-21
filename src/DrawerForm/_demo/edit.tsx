import { DrawerForm, FormFieldConfig } from "@an/an-ui";
import Container from "../../_utils/container";
import { Button, Tooltip } from "antd";
import { useRef } from "react";

export default function Demo() {
  const modalFormRef = useRef<any>(null);
  const fieldsConfig: FormFieldConfig[] = [
    { name: "input", label: "名称", required: true },
    { name: "input2", label: "名称2", type: "input" },
    { name: "input3", label: "名称3", type: "input" },
    { name: "input4", label: "名称4", type: "input" },
    { name: "input5", label: "名称5", type: "input" },
    { name: "input6", label: "名称5", type: "input" },
    { name: "input7", label: "名称5", type: "input" },
    { name: "input8", label: "名称5", type: "input" },
    { name: "input9", label: "名称5", type: "input" },
  ];
  return (
    <Container>
      <DrawerForm
        ref={modalFormRef}
        fieldsConfig={fieldsConfig}
        trigger={<Button>新增</Button>}
        formProps={{ initialValues: { input: 88 } }}
        title={(values) => {
          if (values) {
            return "编辑测试信息";
          }
          return "新增测试信息";
        }}
        onOk={(values, editValues) => {
          const params = { ...values };
          const isEdit = editValues?.id;
          if (isEdit) {
            params.id = editValues.id;
          }
          return new Promise((resolve) => {
            setTimeout(() => {
              resolve(true);
            }, 3000);
          });
        }}
      />
      <Button
        onClick={() => {
          modalFormRef.current.open({
            input: "123",
            input2: "345",
            id: "1111",
          });
        }}
      >
        编辑
      </Button>

      <Tooltip title="这种场景主要是针对接口取获取回显数据的场景">
        <Button
          onClick={() => {
            // 这种场景主要是针对接口取获取回显数据的场景,open的参数是返回值的promise函数
            modalFormRef.current.open(
              () =>
                new Promise((resolve) => {
                  setTimeout(() => {
                    resolve({ input: 999 });
                  }, 3000);
                }),
            );
          }}
        >
          异步数据回显
        </Button>
      </Tooltip>
    </Container>
  );
}
