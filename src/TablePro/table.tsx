import React, {
  useEffect,
  useState,
  useImperativeHandle,
  forwardRef,
  useMemo,
} from "react";
import classnames from "classnames";
import { Table, Tooltip } from "antd";
import type { TableProps } from "antd";
import Setting from "./setting";
import {
  TableProProps,
  TableColumnProType,
  TableParams,
  TableProRef,
} from "./interface";
import { cloneDeep, get } from "lodash-es";
import { InfoCircleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "./index.less";

const DEFAULT_PAGESIZE = 10;

function TablePro<T extends object = any>(
  props: TableProProps<T>,
  ref: React.Ref<TableProRef>,
) {
  const {
    className,
    style,
    title,
    tableLayout = "fixed",
    size,
    dataSource,
    loading,
    columns,
    pagination,
    frontPagination,
    showSetting = true,
    cacheKey,
    scroll,
    emptyColumnValue,
    toolBarRender,
    request,
    onChange,
    ...rest
  } = props;
  const [_loading, setLoading] = useState<TableProps<T>["loading"]>(false);
  const [_dataSource, setDataSource] = useState<TableProps<T>["dataSource"]>(
    [],
  );
  const [_size, setSize] = useState<TableProps<T>["size"]>("large");
  const [tableColumns, setTableColumns] = useState<TableProps<T>["columns"]>(
    [],
  );
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      total: 0,
      current: 1,
      pageSize: props.pagination?.pageSize || DEFAULT_PAGESIZE,
    },
  });

  useEffect(() => {
    if (typeof loading === "boolean") {
      setLoading(loading);
    }
  }, [loading]);

  useEffect(() => {
    if (Array.isArray(dataSource)) {
      setDataSource(dataSource);
    }
  }, [dataSource]);

  useEffect(() => {
    if (typeof size === "string") {
      setSize(size);
    }
  }, [size]);

  useEffect(() => {
    if (Array.isArray(columns)) {
      if (cacheKey && localStorage.getItem(cacheKey)) {
        let cachesColumns = JSON.parse(localStorage.getItem(cacheKey) || "[]");
        cachesColumns = cachesColumns.map?.((item) => {
          const originColumn =
            columns.find((subItem) => subItem.dataIndex === item.dataIndex) ||
            item;
          return {
            ...originColumn,
            ...item,
          };
        });
        setTableColumns(cloneDeep(cachesColumns));
      } else {
        setTableColumns(cloneDeep(columns));
      }
    }
  }, [columns]);

  useEffect(() => {
    if (Array.isArray(tableColumns) && cacheKey) {
      localStorage.setItem(cacheKey, JSON.stringify(tableColumns));
    }
  }, [tableColumns]);

  useEffect(() => {
    queryList();
  }, []);

  const renderColumns = useMemo(() => {
    if (!Array.isArray(tableColumns)) {
      return [];
    }
    return tableColumns.filter((item) => item.show !== false).map(getColumn);
  }, [tableColumns]);

  function getColumn(column: TableColumnProType<T>): TableColumnProType<T> {
    const ellipsis: any =
      column.ellipsis === undefined && !column.render
        ? { showTitle: false, rows: 1 }
        : column.ellipsis;
    if (column.date) {
      column.width = column.width ?? 180;
    }

    const columnRender = (_, record: T, index: number) => {
      const value = get(record, column.dataIndex);
      if (column.render) {
        return column.render(value, record, index);
      }

      const v = column.format ? column.format(value, record, index) : value;
      const text = v ?? emptyColumnValue;

      if (column.date) {
        const time =
          v &&
          dayjs(v).format(
            typeof column.date === "string"
              ? column.date
              : "YYYY-MM-DD HH:mm:ss",
          );
        return (
          <Tooltip placement="topLeft" title={time}>
            {time || emptyColumnValue}
          </Tooltip>
        );
      }

      return (
        <Tooltip placement="topLeft" title={text}>
          {ellipsis?.rows > 1 ? (
            <span
              className="ellipsis-text"
              style={{ WebkitLineClamp: ellipsis.rows }}
            >
              {text}
            </span>
          ) : (
            text
          )}
        </Tooltip>
      );
    };
    let title = column.title;
    if (column.message) {
      title = (
        <>
          {title}
          <Tooltip title={column.message}>
            <InfoCircleOutlined style={{ marginLeft: 5 }} />
          </Tooltip>
        </>
      );
    }

    return {
      ...column,
      title,
      ellipsis: ellipsis?.rows > 1 ? false : ellipsis,
      render: columnRender,
    };
  }

  function queryList({
    pagination,
    filters,
    sorter,
  }: TableParams = tableParams) {
    if (typeof request !== "function") {
      return;
    }
    setTableParams({ pagination, filters, sorter });
    setLoading(true);
    request(
      {
        current: pagination?.current,
        pageSize: pagination?.pageSize,
        begin: (pagination?.current - 1) * pagination?.pageSize,
      },
      filters,
      sorter,
    )
      .then((res) => {
        if (frontPagination) {
          const arr = Array.isArray(res) ? res : [];
          setDataSource(arr);
          setTableParams((pre) => ({
            ...pre,
            pagination: {
              ...pre.pagination,
              total: arr.length,
            },
          }));
        } else {
          const arr = Array.isArray(res?.data) ? res.data : [];
          setDataSource(arr);
          setTableParams((pre) => ({
            ...pre,
            pagination: {
              ...pre.pagination,
              total: res?.total,
            },
          }));
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function onTableChange(
    pagination: TableParams["pagination"],
    filters: TableParams["filters"],
    sorter: TableParams["sorter"],
    extra: any,
  ) {
    if (!frontPagination) {
      return queryList({ pagination, filters, sorter });
    }
    setTableParams({ pagination, filters, sorter });
    onChange?.(pagination, filters, sorter, extra);
  }
  function reload() {
    queryList({
      ...tableParams,
      pagination: { ...tableParams.pagination, current: 1 },
    });
  }
  function refresh() {
    queryList();
  }

  useImperativeHandle(ref, () => ({
    reload,
    refresh,
  }));
  return (
    <div className={classnames("table-pro-wrapper", className)} style={style}>
      <div className="table-pro-list-toolbar-wrapper">
        <div className="table-pro-list-toolbar-left">
          <div className="table-title">{title}</div>
        </div>
        <div className="table-pro-list-toolbar-right">
          <div>{toolBarRender?.()}</div>
          {showSetting && (
            <Setting
              onRefresh={refresh}
              sizeConfig={{ size: _size, onChange: setSize }}
              columnConfig={{
                originColumns: columns,
                columns: tableColumns,
                onChange: setTableColumns,
              }}
            />
          )}
        </div>
      </div>
      <Table
        tableLayout={tableLayout}
        columns={renderColumns}
        loading={_loading}
        dataSource={_dataSource}
        size={_size}
        scroll={{ x: "100%", ...scroll }}
        pagination={
          pagination === false
            ? false
            : {
                showTotal: (t) => `共 ${t || 0} 条`,
                showQuickJumper: true,
                ...pagination,
                ...tableParams.pagination,
              }
        }
        onChange={onTableChange}
        {...rest}
      />
    </div>
  );
}

export default forwardRef(TablePro);
