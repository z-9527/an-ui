import { Button, Form } from "antd";
import { FormPro, FormProProps } from "@an/an-ui";
import Container from "../../_utils/container";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    {
      type: "input",
      label: "名称",
      name: "name",
      required: true,
      templateOptions: {},
    },
    {
      type: "input",
      label: "地址",
      name: "address",
    },
  ];
  function onSubmit() {
    form.validateFields().then((values) => {
      console.log("values", values);
    });
  }
  return (
    <Container>
      <FormPro form={form} fieldsConfig={fieldsConfig} />
      <Button type="primary" onClick={onSubmit}>
        提交
      </Button>
    </Container>
  );
}
