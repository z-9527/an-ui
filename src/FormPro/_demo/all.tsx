/* eslint-disable @typescript-eslint/no-unused-vars */
import { Button, Form } from "antd";
import Container from "../../_utils/container";
import { getCascaderData } from "./services";
import { FormPro, FormProProps } from "@an/an-ui";

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    { name: "input", label: "输入框", type: "input" },
    { name: "inputNumber", label: "数字输入", type: "inputNumber" },
    { name: "search", label: "搜索框", type: "search" },
    {
      name: "autoComplete",
      label: "自动完成",
      type: "autoComplete",
      templateOptions: {
        onSearch(value) {
          console.log("value: ", value);
          return Promise.resolve([
            { label: `111${value}`, value: `111${value}` },
            { label: `222${value}`, value: `222${value}` },
            { label: `333${value}`, value: `333${value}` },
          ]);
        },
      },
    },
    { name: "textarea", label: "文本域", type: "textarea" },
    {
      name: "select",
      label: "下拉选择",
      type: "select",
      templateOptions: {
        options: [
          { label: "A", value: "A" },
          { label: "B", value: "B" },
        ],
      },
    },
    {
      name: "cascader",
      label: "级联选择",
      type: "cascader",
      templateOptions: {
        lastValue: true, // 只获取最后一个值
        options: [
          {
            value: "zhejiang",
            label: "浙江",
            children: [{ value: "hangzhou", label: "杭州" }],
          },
        ],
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
    {
      name: "checkbox",
      label: "多选框",
      type: "checkbox",
      templateOptions: {
        options: [
          { label: "选项1", value: "1" },
          { label: "选项2", value: "2" },
        ],
      },
    },
    {
      name: "radio",
      label: "单选框",
      type: "radio",
      templateOptions: {
        options: [
          { label: "A", value: "A" },
          { label: "B", value: "B" },
        ],
      },
    },
    { name: "date", label: "日期选择", type: "date" },
    {
      name: "dateRange",
      label: "日期范围选择",
      type: "date",
      templateOptions: { range: true },
    },
    { name: "time", label: "时间选择", type: "time" },
    {
      name: "timeRange",
      label: "时间范围选择",
      type: "time",
      templateOptions: { range: true },
    },

    { name: "switch", label: "开关", type: "switch" },

    { name: "color", label: "颜色选择", type: "color" },
    {
      name: "upload",
      label: "上传",
      type: "upload",
      templateOptions: {
        action: "https://www.mocky.io/v2/5cc8019d300000980a055e76",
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
      <Button
        onClick={() => {
          form.setFieldsValue({
            input: "文本内容",
            inputNumber: 123,
            search: "搜索内容",
            autoComplete: "自动完成内容",
            textarea: "多行文本",
            select: "A",
            cascader: "hangzhou",
            treeSelect: "zhejiang",
            checkbox: ["1", "2"],
            radio: "A",
            date: "2024-09-29",
            dateRange: ["2024-09-01", "2024-09-29"],
            time: "12:00:00",
            timeRange: ["08:00:00", "18:00:00"],
            switch: true,
            color: "#1677ff",
            upload: [
              {
                uid: "1",
                name: "demo.png",
                status: "done",
                url: "https://dummyimage.com/100x100/1677ff/fff.png&text=demo",
              },
            ],
          });
        }}
      >
        回显
      </Button>
      <Button
        onClick={() => {
          form.resetFields();
        }}
      >
        清空
      </Button>
    </Container>
  );
}
