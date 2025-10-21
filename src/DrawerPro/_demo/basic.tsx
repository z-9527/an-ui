import { useState } from "react";
import Container from "@/_utils/container";
import { DrawerPro } from "@an/an-ui";
import { Button } from "antd";

export default function Demo() {
  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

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
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>
      <DrawerPro title="Basic Drawer" onClose={onClose} onOk={onOk} open={open}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </DrawerPro>

      <DrawerPro
        title="Basic Drawer"
        trigger={<Button>trigger触发</Button>}
        onOk={onOk}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </DrawerPro>
    </Container>
  );
}
