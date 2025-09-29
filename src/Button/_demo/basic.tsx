import Button from "../index";
import Container from "../../_utils/container";

export default function Demo() {
  return (
    <Container style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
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
    </Container>
  );
}
