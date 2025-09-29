import { Button } from "antd";
import Container from "../../_utils/container";
import { FormFieldConfig } from "../../FormPro";
import ModalForm from "..";

export default function Demo() {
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
      <ModalForm
        fieldsConfig={fieldsConfig}
        trigger={<Button>自定义按钮</Button>}
        title={"测试表单"}
        footer={(originNode: any) => {
          return (
            <>
              {originNode}
              <Button>test</Button>
            </>
          );
        }}
        onOk={(values) => {
          console.log("values: ", values);
        }}
      />
      <ModalForm
        fieldsConfig={fieldsConfig}
        trigger={<Button>自定义按钮顺序</Button>}
        title={"测试表单"}
        footer={(originNode: any) => {
          const children = originNode.props.children;
          return (
            <>
              {children[0]}
              <Button>test</Button>
              {children[1]}
            </>
          );
        }}
        onOk={(values) => {
          console.log("values: ", values);
        }}
      />
    </Container>
  );
}
