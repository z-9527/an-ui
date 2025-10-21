import { Button, Form } from "antd";
import { FormPro, FormProProps } from "@an/an-ui";
import "./repeat.less";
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
      type: "repeat",
      title: "用户信息",
      cols: { span: 24 },
      name: "users", // 最终数据结构为 users: [{userName:'', userPhone:''}]
      className: "bg-repeat",
      childrenCols: { span: 8 },
      children: [
        { type: "input", label: "姓名", name: "userName", required: true },
        { type: "input", label: "年龄", name: "userAge" },
        { type: "input", label: "电话", name: "userPhone" },
        {
          type: "textarea",
          label: "地址",
          name: "userAddress",
          cols: { span: 16 },
        },
      ],
    },
    {
      type: "repeat",
      cols: { span: 24 },
      name: "company",
      addButtonProps: { children: "添加公司信息" },
      className: "my-repeat",
      children: [
        {
          type: "input",
          name: "companyName",
          label(values, formExtra, index) {
            return index === 0 && "公司名称";
          },
          rules: [{ required: true, message: "请输入公司名称" }],
        },
        {
          type: "input",
          label(values, formExtra, index) {
            return index === 0 && "公司电话";
          },
          name: "companyPhone",
          cols: { span: 8 },
        },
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
