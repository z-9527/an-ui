import { Button, Form } from "antd";
import { FormPro, FormProProps } from "@an/an-ui";
import Container from "../../_utils/container";
import { getCascaderData, getOptions } from "./services";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    {
      type: "select",
      name: "select",
      label: "下拉选择",
      templateOptions: {
        request() {
          return getOptions();
        },
      },
    },
    {
      name: "treeSelect",
      label: "树选择",
      type: "treeSelect",
      templateOptions: {
        request() {
          return getCascaderData();
        },
      },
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
