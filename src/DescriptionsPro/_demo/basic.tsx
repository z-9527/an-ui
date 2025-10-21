import { DescriptionsPro, DescriptionsProItem } from "@an/an-ui";
import Container from "../../_utils/container";

export default function Demo() {
  const config: DescriptionsProItem[] = [
    { title: "基本信息" },
    { label: "姓名", name: "name" },
    { label: "性别", name: "gender" },
    { label: "年龄", name: "age" },
    { label: "日期", name: "date", date: true },
    { label: "备注", name: "remark", ellipsis: true },
    { label: "地址", name: "address" },
    { label: "文件列表", name: "files", type: "file", span: 3 },
    {
      label: "自定义render",
      name: "address",
      render: () => <i>自定义内容</i>,
    },
    {
      type: "custom",
      children: <div style={{ margin: "20px 0" }}>自定义内容模块</div>,
    },
    { title: "联系方式" },
    { label: "手机", name: "mobile" },
    { label: "邮箱", name: "email" },
    { label: "微信", name: "wechat" },
    { label: "座机", name: "telephone" },
  ];
  return (
    <Container>
      <DescriptionsPro
        bordered
        column={3}
        config={config}
        data={{
          name: "张三",
          gender: "男",
          age: 28,
          date: new Date(),
          remark:
            "这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息这是一个很长很长的信息",
          address: "北京市朝阳区",
          mobile: "13800000000",
          email: "zhangsan@example.com",
          wechat: "zhangsanwx",
          telephone: "010-88888888",
          dynamic: "动态内容",
          files: [
            {
              url: "https://dummyimage.com/120x120/1677ff/fff.png",
              size: 12345,
            },
            {
              url: "https://dummyimage.com/120x120/faad14/fff.png",
              size: 23456,
            },
          ],
        }}
      />
    </Container>
  );
}
