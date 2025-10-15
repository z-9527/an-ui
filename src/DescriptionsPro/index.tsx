import React, { useMemo } from "react";
import { DescriptionsProItem, DescriptionsProProps } from "./interface";
import classnames from "classnames";
import { Descriptions, Typography } from "antd";
import { get } from "lodash-es";
import dayjs from "dayjs";
import FileListView from "@/FileListView";
import "./index.less";

function getValueFunc(func) {
  if (typeof func === "function") {
    return func;
  }
  return () => func;
}

export default function DescriptionsPro(props: DescriptionsProProps) {
  const {
    className,
    style,
    data,
    config,
    emptyColumnValue,
    title,
    labelWidth = 120,
    size = "middle",
    ...rest
  } = props;
  // 通过title,custom进行分组
  const groups: any[] = useMemo(() => {
    if (!Array.isArray(config)) {
      return [];
    }
    return groupByTitle(config);
  }, [config, data]);

  function groupByTitle(config: DescriptionsProItem[]) {
    const groups = [];
    let currentGroup: any = { title: "", children: [] };
    for (const item of config) {
      if (item.type === "custom") {
        // custom类型单独分组
        if (currentGroup.children.length) groups.push(currentGroup);
        groups.push(item);
        currentGroup = { title: "", children: [] };
      } else if (item.title) {
        if (currentGroup.children.length) groups.push(currentGroup);
        currentGroup = { title: getValueFunc(item.title)(data), children: [] };
      } else {
        const newItem = createItem(item);
        if (newItem) {
          currentGroup.children.push(newItem);
        }
      }
    }
    if (currentGroup.children.length) groups.push(currentGroup);
    return groups;
  }

  function getChildren(item, value, data) {
    if (item.render) {
      return item.render(value, data);
    }
    if (item.ellipsis) {
      return (
        <Typography.Paragraph
          ellipsis={{ rows: 3, expandable: "collapsible", ...item.ellipsis }}
          style={{ color: "inherit" }}
        >
          {value}
        </Typography.Paragraph>
      );
    }
    if (item.date) {
      return dayjs(value).format(
        typeof item.date === "string" ? item.date : "YYYY-MM-DD HH:mm:ss",
      );
    }
    if (item.type === "file") {
      return <FileListView files={value} />;
    }
    return value;
  }

  function createItem(item) {
    let value = get(data, item.name);
    if (item.format) {
      value = item.format(value, data);
    }
    if (getValueFunc(item.hide)(value, data)) {
      return null;
    }
    return {
      ...item,
      labelStyle: {
        width: rest.bordered ? labelWidth : "auto",
        ...item.labelStyle,
      },
      children: getChildren(item, value, data) ?? emptyColumnValue,
    };
  }

  return (
    <div className={classnames("descriptions-pro", className)} style={style}>
      {groups.map((group, index) => (
        <React.Fragment key={index}>
          {group.type === "custom" ? (
            group.children
          ) : (
            <Descriptions
              title={index === 0 ? title || group.title : group.title}
              items={group.children}
              size={size}
              {...rest}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
