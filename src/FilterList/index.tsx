import { useUpdateEffect } from "ahooks";
import { App, Button, Checkbox, Form } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import classnames from "classnames";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import FilterForm from "../FilterForm";
import TablePro from "../TablePro";
import { FilterListProps, FilterListPropsRef } from "./interface";
import "./index.less";
import { omit } from "lodash-es";

function FilterList(
  props: FilterListProps,
  ref: React.Ref<FilterListPropsRef>,
) {
  const {
    className,
    style,
    fieldsConfig,
    rowKey = "id",
    columns,
    frontPagination,
    toolBarRender,
    request,
    manual = false,
    formValues: propsFormValues,
    formProps,
    tableProps,
    batchOperations = [],
    onClear,
    onSearch,
  } = props;
  const [form] = Form.useForm();
  const tableRef = useRef<any>(null);
  const [formValues, setFormValues] = useState<any>(
    formProps?.initialValues || {},
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { modal } = App.useApp();

  useEffect(() => {
    if (propsFormValues) {
      form.setFieldsValue({ ...propsFormValues });
      setFormValues((pre: any) => ({ ...pre, ...propsFormValues }));
    }
  }, [propsFormValues]);

  useUpdateEffect(() => {
    reload();
  }, [formValues]);

  useImperativeHandle(ref, () => ({
    values: formValues,
    setFormValues,
    form: form,
    selectedRowKeys,
    setSelectedRowKeys,
    reload,
    refresh: () => {
      tableRef.current?.refresh();
    },
  }));

  const haveBatch = batchOperations?.length > 0;
  const hasSelected = selectedRowKeys.length > 0;

  const rowSelection = {
    fixed: true,
    columnWidth: 60,
    preserveSelectedRowKeys: true,
    selectedRowKeys,
    onChange: (newSelectedRowKeys: any) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  function onBatchAction(item: any) {
    item?.onClick?.(selectedRowKeys);
    modal.confirm({
      title: "提示",
      ...item.confirm,
      onOk() {
        return item.onOk?.(selectedRowKeys)?.then((res: any) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-expressions
          item.completedAction === "refresh"
            ? (() => {
                tableRef.current?.refresh();
                setSelectedRowKeys([]);
              })()
            : reload();
          item?.onSuccess?.(selectedRowKeys, item);

          return res;
        });
      },
    });
  }

  function reload() {
    tableRef.current?.reload();
    setSelectedRowKeys([]);
  }

  const filterListSize = localStorage.getItem("filterListSize") || "small";

  return (
    <div>
      <div
        className={classnames("filter-list-wrapper", className)}
        style={style}
      >
        <FilterForm
          form={form}
          className="filter-box"
          fieldsConfig={fieldsConfig}
          gutter={16}
          onClear={(values) => {
            setFormValues(values);
            onClear?.(values);
          }}
          onSearch={(values) => {
            setFormValues({ ...values });
            onSearch?.(values);
          }}
          {...formProps}
        />
        <TablePro
          ref={tableRef}
          rowKey={rowKey}
          className="table-list"
          columns={columns}
          request={(page) => request?.(page, formValues)}
          size={filterListSize as SizeType}
          manual={manual}
          toolBarRender={toolBarRender}
          frontPagination={frontPagination}
          rowClassName={(record, index) => (index % 2 === 1 ? "odd" : "even")}
          {...tableProps}
          rowSelection={
            haveBatch
              ? { ...rowSelection, ...tableProps?.rowSelection }
              : tableProps?.rowSelection
          }
          pagination={
            typeof tableProps?.pagination === "boolean"
              ? tableProps.pagination
              : { size: "default", ...tableProps?.pagination }
          }
        />
      </div>
      {haveBatch && (
        <div className={classnames("table-footer", { show: hasSelected })}>
          <div className="footer-left">
            <Checkbox indeterminate={true} style={{ marginRight: 10 }} />
            <div>已选 {selectedRowKeys.length} 项</div>
            <Button type="link" onClick={() => setSelectedRowKeys([])}>
              取消
            </Button>
          </div>
          <div className="footer-right">
            {batchOperations.map((item, index) => {
              const render = item.render;
              return (
                <React.Fragment key={index}>
                  {render ? (
                    render(selectedRowKeys, item)
                  ) : (
                    <Button
                      onClick={() => onBatchAction(item)}
                      {...omit(item, [
                        "render",
                        "onClick",
                        "onOk",
                        "completedAction",
                        "onSuccess",
                        "confirm",
                      ])}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default forwardRef(FilterList);
