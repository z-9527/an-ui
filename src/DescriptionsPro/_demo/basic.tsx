import { DescriptionsPro } from "@an-ui";
import Container from "../../_utils/container";

export default function Demo() {
  return (
    <Container>
      <DescriptionsPro
        title="分组标题"
        bordered
        // column={3}
        data={{
          name: "否；漏打卡就发了看见啊李开复电视剧阿里副科级撒了快捷方式拉科技发啦师傅拉师傅拉什科法拉克时间浪费加上了就发啦",
          date: new Date(),
        }}
        // emptyColumnValue="-"
        config={[
          { label: "fdafaf", name: "name", ellipsis: true },
          { label: "fdafaf", name: "name", ellipsis: { rows: 2 } },
          { label: "fdafaf", name: "date", date: true },
          { label: "fdafaf", name: "name2" },
          { label: "fdafaf", name: "name" },
          { type: "custom", children: <div>自定义内容</div> },
          { title: "2", content: "fdaf" },
          { label: "fdafaf" },
          { label: "fdafaf" },
          {
            title: () => {
              return "动态标题";
            },
            content: "fdaf",
          },
          { label: "fdafaf" },
        ]}
      />
    </Container>
  );
}
