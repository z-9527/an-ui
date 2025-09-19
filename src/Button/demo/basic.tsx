import React from "react";
import Button from "../index";

export default function Demo() {
  return (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
      <Button type="primary">Primary Button</Button>
      <Button>Default Button</Button>
      <Button type="dashed">Dashed Button</Button>
      <Button type="text">Text Button</Button>
      <Button type="link">Link Button</Button>
      <Button type="primary" disabled>
        Disabled Button
      </Button>
      <Button type="primary" loading>
        Loading Button
      </Button>
    </div>
  );
}
