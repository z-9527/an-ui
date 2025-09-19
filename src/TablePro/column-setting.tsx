import {
  SettingOutlined,
  VerticalAlignBottomOutlined,
  VerticalAlignMiddleOutlined,
  VerticalAlignTopOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Divider, Popover, Tooltip } from "antd";
import SortableList from "./sortable-list";
import { cloneDeep } from "lodash-es";
import { useMemo } from "react";
import { useToken } from "./utils";

interface ColumnSettingProps {
  columns?: any[];
  originColumns?: any[];
  onChange?: (arr: any) => unknown;
}

interface ColumnListProps {
  list: any[];
  title: string;
  fixed?: boolean | "left" | "right";
  onChange?: (arr?: any[]) => unknown;
  adjustPosition?: (index, from, to) => unknown;
}
interface ColumnItemProps {
  item?: any;
  index?: number;
  fixed?: boolean | "left" | "right";
  onChange?: () => unknown;
  adjustPosition?: (index, from, to) => unknown;
}

const ColumnItem = (props: ColumnItemProps) => {
  const { item, index, fixed, onChange, adjustPosition } = props;
  const color = useToken();

  const config = [
    {
      title: "固定在左侧",
      icon: <VerticalAlignTopOutlined />,
      fixed: "left",
    },
    {
      title: "不固定",
      icon: <VerticalAlignMiddleOutlined />,
      fixed: false,
    },
    {
      title: "固定在右侧",
      icon: <VerticalAlignBottomOutlined />,
      fixed: "right",
    },
  ];

  return (
    <div className="drag-list-item">
      <div className="drag-icon">
        <svg
          viewBox="64 64 896 896"
          focusable="false"
          data-icon="holder"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M300 276.5a56 56 0 1056-97 56 56 0 00-56 97zm0 284a56 56 0 1056-97 56 56 0 00-56 97zM640 228a56 56 0 10112 0 56 56 0 00-112 0zm0 284a56 56 0 10112 0 56 56 0 00-112 0zM300 844.5a56 56 0 1056-97 56 56 0 00-56 97zM640 796a56 56 0 10112 0 56 56 0 00-112 0z"></path>
        </svg>
      </div>
      <div style={{ flex: 1 }}>
        <Checkbox
          checked={item.show}
          onChange={(event) => {
            item.show = event.target.checked;
            onChange?.();
          }}
        >
          <div className="checkbox-label">{item.title}</div>
        </Checkbox>
      </div>
      <div className="action-box">
        {config.map(
          (item) =>
            fixed !== item.fixed && (
              <Tooltip key={item.title} title={item.title}>
                <div
                  className="action-icon"
                  style={{ color }}
                  onClick={(event) => {
                    event.stopPropagation();
                    adjustPosition?.(index, fixed, item.fixed);
                  }}
                >
                  {item.icon}
                </div>
              </Tooltip>
            )
        )}
      </div>
    </div>
  );
};

const ColumnList = (props: ColumnListProps) => {
  const { title, fixed, list, onChange, adjustPosition } = props;
  return (
    <div className="column-list">
      <div className="sub-title">{title}</div>
      <SortableList
        items={list}
        itemRender={(item, index) => (
          <ColumnItem
            item={item}
            index={index}
            fixed={fixed}
            onChange={onChange}
            adjustPosition={adjustPosition}
          />
        )}
        onChange={onChange}
      />
    </div>
  );
};

export default function ColumnSetting(props: ColumnSettingProps) {
  const {
    columns = [],
    originColumns = [],
    onChange = () => undefined,
  } = props;

  const { leftList, rightList, list } = useMemo(() => {
    const leftList: any[] = [];
    const rightList: any[] = [];
    const list: any[] = [];
    columns.forEach((item) => {
      const { fixed } = item;
      item.show = !(item.show === false);
      item.id = item.key || item.dataIndex;
      if (fixed === "left" || fixed === true) {
        item.fixed = "left";
        leftList.push(item);
        return;
      }
      if (fixed === "right") {
        rightList.push(item);
        return;
      }
      item.fixed = false;
      list.push(item);
    });
    return { leftList, rightList, list };
  }, [columns]);

  function onColumnsChange(
    _leftList = leftList,
    _list = list,
    _rightList = rightList
  ) {
    const arr = [
      ..._leftList.map((item) => ({ ...item, fixed: "left" })),
      ..._list.map((item) => ({ ...item, fixed: false })),
      ..._rightList.map((item) => ({ ...item, fixed: "right" })),
    ];
    onChange(arr);
  }
  function onReset() {
    onChange(cloneDeep(originColumns));
  }
  function adjustPosition(index, from, to) {
    const listMap = {
      left: leftList,
      false: list,
      right: rightList,
    };
    const directionMap = {
      left: 0,
      false: 1,
      right: 2,
    };
    const item = listMap[from]?.splice(index, 1)?.[0];
    const direction =
      directionMap[to] - directionMap[from] > 0 ? "unshift" : "push";

    listMap[to]?.[direction]?.(item);
    onColumnsChange();
  }

  return (
    <Popover
      overlayClassName="column-setting-overlay"
      placement="bottomRight"
      content={
        <div>
          <div className="column-setting-header">
            <span>列展示</span>
            <Button type="link" style={{ padding: 0 }} onClick={onReset}>
              重置
            </Button>
          </div>
          <Divider style={{ margin: 0 }} />
          <div className="content-body">
            <ColumnList
              title="固定在左侧"
              fixed="left"
              list={leftList}
              onChange={(v) => onColumnsChange(v)}
              adjustPosition={adjustPosition}
            />
            <ColumnList
              title="不固定"
              fixed={false}
              list={list}
              onChange={(v) => onColumnsChange(undefined, v)}
              adjustPosition={adjustPosition}
            />
            <ColumnList
              title="固定在右侧"
              fixed="right"
              list={rightList}
              onChange={(v) => onColumnsChange(undefined, undefined, v)}
              adjustPosition={adjustPosition}
            />
          </div>
        </div>
      }
      trigger={"click"}
    >
      <Tooltip title="列设置">
        <SettingOutlined className="setting-icon" />
      </Tooltip>
    </Popover>
  );
}
