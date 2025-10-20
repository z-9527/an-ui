import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Table } from "antd";
import { forwardRef, useEffect, useImperativeHandle, useMemo } from "react";
import {
  AddPosition,
  EditableTableColumnType,
  EditableTableProps,
  EditableTableRef,
} from "./interface";
import FormField from "@/FormPro/form-field";

function EditableTable(
  props: EditableTableProps,
  ref: React.Ref<EditableTableRef>,
) {
  const {
    value,
    onChange,
    columns,
    tableProps,
    formProps,
    addText = "添加",
    maxLength = Infinity,
  } = props;
  const [form] = Form.useForm();
  const newValue = useMemo(() => {
    return (
      value?.map?.((item, index) => ({
        ...item,
        key: item.key || `${Date.now()}-${index}`,
      })) || []
    );
  }, [value]);

  useEffect(() => {
    const v = newValue?.reduce?.((total: any, cur: any) => {
      total[cur.key] = cur;
      return total;
    }, {});
    form?.setFieldsValue(v);
  }, [newValue]);

  // 获取表单数据
  function getData() {
    return newValue.map((item) => {
      return {
        ...item,
        ...form?.getFieldValue(item.key),
      };
    });
  }

  // 删除行
  function onDelete(key: string) {
    let arr = getData();
    arr = arr.filter((item) => item.key !== key);
    onChange?.(arr);
  }

  // 添加行
  function onAdd(position: AddPosition = "bottom", row = {}) {
    const arr = getData();
    let newRow: any = {};
    // 添加初始值
    columns?.forEach((item) => {
      if (item.initialValue) {
        newRow[item.dataIndex] = item.initialValue;
      }
    });
    newRow = {
      ...newRow,
      ...row,
      isNew: true,
      key: `${Date.now()}`,
    };
    if (position === "top") {
      arr.unshift(newRow);
    } else {
      arr.push(newRow);
    }
    onChange?.(arr);
  }

  // 复制行
  function onCopy(key: string, position: AddPosition = "bottom", row = {}) {
    const arr = getData();
    const r: any = arr.find((item) => item.key === key) || {};
    const newRow = {
      ...r,
      ...row,
    };
    onAdd(position, newRow);
  }

  // 利用事件委托收集表单项的onBlur事件
  function onBlur() {
    const arr = getData();
    onChange?.(arr);
  }

  const refObj = {
    form,
    onAdd,
    onDelete,
    onCopy,
  };

  function createColumn(item: EditableTableColumnType) {
    if (item.type) {
      return {
        ...item,
        render: (text: any, record: any) => {
          return (
            <FormField
              name={[record.key, item.dataIndex]}
              noStyle
              {...item}
              templateOptions={{
                ...item.templateOptions,
                style: { width: "100%" },
              }}
            />
          );
        },
      };
    }
    if (item.render) {
      return {
        ...item,
        render: (text: any, record: any, index: number) =>
          item.render(text, record, index, refObj),
      };
    }
    return item;
  }

  const newColumns: any = useMemo(() => {
    if (!Array.isArray(columns)) {
      return [];
    }
    return columns.map((item) => createColumn(item));
  }, [columns]);

  useImperativeHandle(ref, () => refObj);
  return (
    <div onBlur={onBlur}>
      <Form component={false} form={form} {...formProps}>
        <Table
          columns={newColumns}
          dataSource={newValue}
          pagination={false}
          {...tableProps}
        />
        {newValue.length < maxLength && (
          <Button
            block
            type="dashed"
            style={{ marginTop: 10 }}
            icon={<PlusOutlined />}
            onClick={() => onAdd()}
          >
            {addText}
          </Button>
        )}
      </Form>
    </div>
  );
}

export default forwardRef(EditableTable);
