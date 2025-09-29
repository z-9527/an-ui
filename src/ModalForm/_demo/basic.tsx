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
        trigger={<Button>新增</Button>}
        title={"测试表单"}
        onOk={(values) => {
          console.log("values: ", values);
        }}
      />
    </Container>
  );
}
