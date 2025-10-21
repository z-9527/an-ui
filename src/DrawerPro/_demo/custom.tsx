import Container from "@/_utils/container";
import { DrawerPro } from "@an/an-ui";
import { Button } from "antd";

export default function Demo() {
  // 异步关闭
  function onOk() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 3000);
    });
  }
  return (
    <Container>
      <DrawerPro
        title="Basic Drawer"
        onOk={onOk}
        trigger={<Button>trigger触发</Button>}
        footer={(originNode: any) => {
          const children = originNode.props.children;
          return (
            <>
              {children[0]}
              <Button>test</Button>
              {children[1]}
            </>
          );
        }}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </DrawerPro>
    </Container>
  );
}
