import { Button, Form } from "antd";
import { FormPro, FormProProps } from "@an/an-ui";
import "./group.less";
import Container from "../../_utils/container";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    {
      type: "input",
      label: "名称",
      name: "name",
    },
    {
      type: "input",
      label: "地址",
      name: "address",
    },
    {
      type: "group",
      title: "用户信息",
      cols: { span: 24 },
      name: "userInfo", // 传name，会生成{userInfo:{userName:'', userPhone:''}}结构
      children: [
        { type: "input", label: "姓名", name: "userName", required: true },
        { type: "input", label: "电话", name: "userPhone" },
      ],
    },
    {
      type: "group",
      title: "公司信息",
      cols: { span: 24 },
      children: [
        { type: "input", label: "公司名称", name: "companyName" },
        { type: "input", label: "公司电话", name: "companyPhone" },
      ],
    },
  ];
  function onSubmit() {
    form.validateFields().then((values) => {
      console.log("values", values);
    });
  }
  return (
    <Container>
      <FormPro form={form} fieldsConfig={fieldsConfig} cols={{ span: 12 }} />
      <Button type="primary" onClick={onSubmit}>
        提交
      </Button>
    </Container>
  );
}
