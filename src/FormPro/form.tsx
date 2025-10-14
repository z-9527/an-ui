import React from "react";
import { Form, Row } from "antd";
import { FormProProps } from "./interface";
import classnames from "classnames";
import FormField from "./form-field";
import "./index.less";

export default function FormPro(props: FormProProps) {
  const {
    className,
    cols = { span: 24 },
    layout = "vertical",
    gutter = 24,
    fieldsConfig,
    formExtra,
    form,
    fieldComponents,
    children,
    readOnly,
    ...rest
  } = props;

  return (
    <Form
      className={classnames("form-pro-wrapper", className)}
      form={form}
      layout={layout}
      {...rest}
    >
      <Row gutter={gutter}>
        {fieldsConfig?.map?.((field, index) => (
          <FormField
            {...field}
            key={field.name || index}
            formExtra={formExtra}
            fieldComponents={fieldComponents}
            cols={field.cols ?? cols}
            {...(["group", "repeat"].includes(field.type)
              ? { childrenCols: field.childrenCols ?? cols }
              : {})}
            gutter={field.gutter ?? gutter}
            readOnly={field.readOnly ?? readOnly}
          />
        ))}
      </Row>
      {children}
    </Form>
  );
}
