import request from "../../_utils/request";
import Mock from "mockjs";

export function getOptions(): any {
  return request.post(
    "https://jsonplaceholder.typicode.com/posts",
    Mock.mock({
      success: true,
      [`data|10`]: [{ label: "@cname", value: "@id" }],
    }),
  );
}

export function getCascaderData(): any {
  return request.post(
    "https://jsonplaceholder.typicode.com/posts",
    Mock.mock({
      success: true,
      data: [
        {
          value: "zhejiang",
          label: "浙江",
          children: [
            {
              value: "hangzhou",
              label: "杭州",
              children: [
                {
                  value: "xihu",
                  label: "西湖",
                },
              ],
            },
          ],
        },
        {
          value: "jiangsu",
          label: "江苏",
          children: [
            {
              value: "nanjing",
              label: "南京",
              children: [
                {
                  value: "zhonghuamen",
                  label: "中华门",
                },
              ],
            },
          ],
        },
      ],
    }),
  );
}
