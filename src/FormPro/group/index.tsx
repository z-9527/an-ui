import { Row } from "antd";
import FormField from "../form-field";

export default function Group(props: any) {
  const { children, title, gutter, name, childrenCols, ...rest } = props;
  if (!Array.isArray(children)) {
    return null;
  }
  return (
    <div className="form-group">
      {title && <div className="form-group-title">{title}</div>}
      <Row gutter={gutter} className="form-group-rows">
        {children.map((item) => {
          // 处理group嵌套group的场景
          let pathName = Array.isArray(name)
            ? name.concat(item.name)
            : [name].concat(item.name);

          pathName = pathName.filter((i) => i);
          return (
            <FormField
              key={item.name}
              cols={childrenCols}
              {...rest}
              {...item}
              name={pathName}
            />
          );
        })}
      </Row>
    </div>
  );
}
