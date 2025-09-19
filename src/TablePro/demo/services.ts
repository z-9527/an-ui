import request from "../../_utils/request";
import Mock from "mockjs";

export function getTableList(params: any): any {
  const { begin = 0, pageSize = 10 } = params || {};
  return request.post(
    "https://jsonplaceholder.typicode.com/posts",
    Mock.mock({
      success: true,
      data: {
        [`data|${pageSize}`]: [
          {
            test: Number(begin),
            title: "@ctitle",
            "price|1000-4000": 400,
            city: "@city",
            name: "@cname",
            "status|+1": ["CONFIRMED", "CANCEL", "PAUSE", "UNDERWAY"],
            purchasePerson: "@csentence",
            time: Date.now(),
            remark: "@cparagraph",
            key: "@id",
            id: "@id",
            ip: "@ip",
            "number|+1": Number(begin),
            userInfo: {
              name: "@cname",
              age: "@integer(18, 60)",
              address: "@county(true)",
            },
          },
        ],
        total: 100,
      },
    }),
  );
}
