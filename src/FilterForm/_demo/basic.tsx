import { Form } from "antd";
import Container from "../../_utils/container";
import { FormFieldConfig } from "../../FormPro";
import FilterForm from "../index";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormFieldConfig[] = [
    { name: "input", label: "名称" },
    { name: "input2", label: "名称2" },
    {
      name: "input3",
      label: "名称3",
      type: "date",
      templateOptions: { range: true },
    },
    {
      name: "date",
      label: "名称4",
      type: "date",
      templateOptions: { range: true },
    },
    { name: "input5", label: "名称5" },
    { name: "input6", label: "名称5" },
    { name: "input7", label: "名称5" },
    { name: "input8", label: "名称5" },
    { name: "input9", label: "名称5" },
  ];
  return (
    <Container>
      <FilterForm
        form={form}
        fieldsConfig={fieldsConfig}
        onClear={() => console.log(111)}
        onSearch={console.log}
        onCollapse={console.log}
      />
    </Container>
  );
}
