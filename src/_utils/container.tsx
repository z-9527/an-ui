/**
 * demo演示，请勿在业务项目中使用
 */
import { App, ConfigProvider } from "antd";
import zhCN from "antd/es/locale/zh_CN";
import { useEffect } from "react";
import "dayjs/locale/zh-cn";

function getNodesBetween(parent, startNode, endNode) {
  const nodes: HTMLDivElement[] = [];
  let foundStart = false;
  for (const node of parent.childNodes) {
    if (node === startNode) {
      foundStart = true;
      continue;
    }
    if (node === endNode) break;
    if (foundStart) nodes.push(node);
  }
  return nodes;
}

// 隐藏代码演示的子标题，但是保留侧边栏锚点导航
function hideTitle() {
  const parent = document.querySelector(".vp-doc")?.firstChild;
  const startNode = document.getElementById("demo");
  const endNode = document.getElementById("api");
  const betweenNodes = getNodesBetween(parent, startNode, endNode);
  betweenNodes.forEach((node) => {
    if (node.tagName === "H3") {
      node.style.cssText = "visibility: hidden; margin: 0;";
    }
  });
}

export default function Container(props: any) {
  useEffect(() => {
    hideTitle(); //隐藏demo子标题，但是保留侧边栏锚点导航
  }, []);
  return (
    <ConfigProvider locale={zhCN}>
      <App>{props.children}</App>
    </ConfigProvider>
  );
}
