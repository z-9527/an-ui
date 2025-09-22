import { Button, Col, Form, Row } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import classnames from "classnames";
import FormField from "../form-field";
import { cloneDeep } from "lodash-es";

export default function Repeat(props: any) {
  const {
    className,
    style,
    label,
    name,
    required,
    rules: rulesProps = [],
    title,
    gutter,
    children,
    childrenCols = { span: 6 },
    formExtra,
    initialValue,
    addButtonProps,
    maxLength = Infinity,
    minLength = -Infinity,
  } = props;
  const rules = required
    ? [
        {
          validator: (rule, value: any[]) => {
            if (required && (!value || value.length === 0)) {
              return Promise.reject(new Error((label || name) + "不能为空"));
            }
            return Promise.resolve();
          },
        },
        ...rulesProps,
      ]
    : rulesProps;

  if (!Array.isArray(children)) {
    return null;
  }

  return (
    <div className={classnames("form-repeat", className)} style={style}>
      <Form.List name={name} rules={rules} initialValue={initialValue}>
        {(fields, { add, remove }, { errors }) => (
          <>
            {fields.map(({ key, name, ...restField }, i) => (
              <div key={key} className="form-repeat-item">
                <div className="form-repeat-item-header">
                  {title && (
                    <div className="form-repeat-item-title">
                      {typeof title === "function"
                        ? title(i)
                        : `${title} ${i + 1}`}
                    </div>
                  )}
                </div>
                <Row gutter={gutter} className="form-repeat-item-rows">
                  {children?.map?.((item) => {
                    const cloneItem = cloneDeep(item);
                    if (typeof cloneItem.label === "function") {
                      const func = cloneItem.label;
                      cloneItem.label = (...args) => func(...args, i);
                    }
                    const pathName = Array.isArray(name)
                      ? name.concat(cloneItem.name)
                      : [name].concat(cloneItem.name);
                    return (
                      <FormField
                        cols={childrenCols}
                        formExtra={formExtra}
                        {...restField}
                        {...cloneItem}
                        key={pathName}
                        name={pathName}
                      />
                    );
                  })}
                  {fields.length > minLength && (
                    <Col>
                      <Form.Item className="form-repeat-item-action">
                        <Button
                          type="link"
                          onClick={() => remove(name)}
                          size="small"
                          icon={<DeleteOutlined style={{ fontSize: 18 }} />}
                        />
                      </Form.Item>
                    </Col>
                  )}
                </Row>
              </div>
            ))}
            <Form.Item>
              {fields.length < maxLength && (
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                  {...addButtonProps}
                >
                  {addButtonProps?.children || "新增"}
                </Button>
              )}
              <Form.ErrorList errors={errors} />
            </Form.Item>
          </>
        )}
      </Form.List>
    </div>
  );
}
