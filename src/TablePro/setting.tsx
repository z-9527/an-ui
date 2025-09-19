import {
  ReloadOutlined,
  ColumnHeightOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
} from "@ant-design/icons";
import { Dropdown, Space, Tooltip } from "antd";
import ColumnSetting from "./column-setting";
import { useState } from "react";

interface SettingProps {
  onRefresh?: () => unknown;
  sizeConfig?: {
    size: string;
    onChange?: (key: string) => unknown;
  };
  columnConfig?: {
    columns?: any[];
    originColumns?: any[];
    onChange?: (arr: any) => unknown;
  };
}

export default function Setting(props: SettingProps) {
  const { onRefresh, sizeConfig, columnConfig } = props;
  const [full, setFull] = useState(false);

  function toggleFullScreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
      setFull(false);
    } else {
      document.documentElement.requestFullscreen?.();
      setFull(true);
    }
  }

  return (
    <Space className="setting-wrapper" size="middle">
      <Tooltip title="刷新">
        <ReloadOutlined
          className="setting-icon"
          onClick={() => onRefresh?.()}
        />
      </Tooltip>
      <Tooltip title="密度">
        <Dropdown
          overlayStyle={{ width: 80 }}
          menu={{
            selectedKeys: [sizeConfig?.size],
            items: [
              {
                key: "large",
                label: "默认",
              },
              {
                key: "middle",
                label: "中等",
              },
              {
                key: "small",
                label: "紧凑",
              },
            ],
            onClick: ({ key }) => sizeConfig?.onChange?.(key),
          }}
          trigger={["click"]}
        >
          <ColumnHeightOutlined className="setting-icon" />
        </Dropdown>
      </Tooltip>
      <ColumnSetting {...columnConfig} />
      <Tooltip title={full ? "退出全屏" : "全屏"}>
        {full ? (
          <FullscreenExitOutlined
            className="setting-icon"
            onClick={toggleFullScreen}
          />
        ) : (
          <FullscreenOutlined
            className="setting-icon"
            onClick={toggleFullScreen}
          />
        )}
      </Tooltip>
    </Space>
  );
}
