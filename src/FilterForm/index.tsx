import React, { useEffect, useMemo, useState } from "react";
import classnames from "classnames";
import FormPro, { FormFieldConfig } from "../FormPro";
import { Button } from "antd";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { FilterFormProps } from "./interface";
import "./index.less";

export default function FilterForm(props: FilterFormProps) {
  const {
    className,
    style,
    foldRow = 1,
    form,
    fieldsConfig: propsFieldsConfig = [],
    cols = { span: 6 },
    searchText = "查询",
    clearText = "重置",
    collapse: propsCollapse,
    onSearch,
    onClear,
    onCollapse,
    ...rest
  } = props;
  const [collapse, setCollapse] = useState(true);

  useEffect(() => {
    setCollapse(canCollapse());
  }, [foldRow, propsFieldsConfig]);

  useEffect(() => {
    if (typeof propsCollapse === "boolean") {
      setCollapse(propsCollapse);
    }
  }, [propsCollapse]);

  function canCollapse() {
    const minCollapseLength = (24 / cols.span) * foldRow;
    if (!foldRow || propsFieldsConfig?.length < minCollapseLength) {
      return false;
    }
    return true;
  }

  function footerOffset(length) {
    const col = 24 / cols.span;
    const offset = col - (length % col);
    return offset === col ? 0 : offset * cols.span;
  }

  const fieldsConfig: FormFieldConfig[] = useMemo(() => {
    let arr = propsFieldsConfig.slice();
    const col = 24 / cols.span;
    if (collapse) {
      arr = arr.slice(0, col * foldRow - 1);
    }
    return arr.concat({
      type: "custom",
      label: " ",
      cols: {
        offset: footerOffset(arr.length + 1),
        span: cols.span,
      },
      templateOptions: {
        children: (
          <div style={{ textAlign: "right" }}>
            <Button
              type="primary"
              onClick={() => {
                form?.validateFields()?.then(() => {
                  const values = form?.getFieldsValue(true);
                  fieldsConfig.forEach((field) => {
                    if (
                      field.type === "date" &&
                      field.templateOptions?.range &&
                      !field.templateOptions?.showTime
                    ) {
                      values[field.name] = [
                        dayjs(values[field.name]?.[0])
                          .startOf("day")
                          .format("YYYY-MM-DD HH:mm:ss"),
                        dayjs(values[field.name]?.[1])
                          .endOf("day")
                          .format("YYYY-MM-DD HH:mm:ss"),
                      ];
                    }
                  });
                  onSearch?.(values); // 传true的原因是有可能搜索项在折叠状态下
                });
              }}
            >
              {searchText}
            </Button>
            <Button
              style={{ marginLeft: 8 }}
              onClick={() => {
                form?.resetFields();
                onClear?.(form?.getFieldsValue(true));
              }}
            >
              {clearText}
            </Button>
            {canCollapse() && (
              <Button
                type="link"
                onClick={() => {
                  onCollapse?.(!collapse);
                  setCollapse(!collapse);
                }}
                style={{ paddingRight: 0 }}
              >
                {collapse ? (
                  <>
                    展开&nbsp;
                    <DownOutlined />
                  </>
                ) : (
                  <>
                    收起&nbsp;
                    <UpOutlined />
                  </>
                )}
              </Button>
            )}
          </div>
        ),
      },
    });
  }, [collapse, propsFieldsConfig]);

  return (
    <div className={classnames("filter-form-wrapper", className)} style={style}>
      <FormPro form={form} fieldsConfig={fieldsConfig} cols={cols} {...rest} />
    </div>
  );
}
