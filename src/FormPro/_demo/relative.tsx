/* eslint-disable @typescript-eslint/no-unused-vars */
import { Button, Form } from "antd";
import { FormPro, FormProProps } from "@an/an-ui";
import Container from "../../_utils/container";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    {
      type: "select",
      name: "type",
      label: "联动选项",
      templateOptions: {
        options: [
          { label: "隐藏姓名", value: "1" },
          { label: "必填年龄", value: "2" },
          { label: "只读地址", value: "3" },
          { label: "禁用学校", value: "4" },
        ],
      },
    },
    {
      type: "input",
      label: "姓名",
      name: "name",
      dependencies: ["type"],
      hide(values, formExtra) {
        return values?.type === "1";
      },
    },
    {
      type: "input",
      label: "年龄",
      name: "age",
      dependencies: ["type"],
      required(values, formExtra) {
        return values?.type === "2";
      },
    },
    {
      type: "input",
      label: "地址",
      name: "address",
      initialValue: "北京市海淀区",
      dependencies: ["type"],
      readOnly(values, formExtra) {
        return values?.type === "3";
      },
    },
    {
      type: "input",
      label: "学校",
      name: "school",
      dependencies: ["type"],
      disabled(values, formExtra) {
        return values?.type === "4";
      },
    },
    {
      type: "select",
      label: "城市",
      name: "city",
      tooltip: "选择城市，会联动街道",
      templateOptions: {
        options: [
          { label: "北京", value: "beijing" },
          { label: "杭州", value: "hangzhou" },
        ],
        onChange(value) {
          form.setFieldsValue({ street: undefined });
        },
      },
    },
    {
      type: "select",
      label: "街道",
      name: "street",
      dependencies: ["city"],
      templateOptions(values, formExtra) {
        return {
          request() {
            // console.log(123, values);
            if (values.city === "beijing") {
              return Promise.resolve([
                { label: "海淀区", value: "haidian" },
                { label: "朝阳区", value: "chaoyang" },
              ]);
            }
            if (values.city === "hangzhou") {
              return Promise.resolve([
                { label: "西湖区", value: "xihu" },
                { label: "余杭区", value: "yuhang" },
              ]);
            }
            return Promise.resolve([]);
          },
        };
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
      <FormPro form={form} fieldsConfig={fieldsConfig} cols={{ span: 12 }} />
      <Button type="primary" onClick={onSubmit}>
        提交
      </Button>
    </Container>
  );
}
