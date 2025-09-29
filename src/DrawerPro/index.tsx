import { Button, Drawer, Space } from "antd";
import classnames from "classnames";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import "./index.less";
import { DrawerProProps } from "./interface";

function DrawerPro(props: DrawerProProps, ref: any) {
  const {
    className,
    cancelText = "取消",
    okText = "确定",
    footer,
    trigger,
    onClose: propsOnClose,
    open: propsOpen,
    onOpenChange,
    ...other
  } = props;
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof propsOpen === "boolean") {
      setOpen(propsOpen);
    }
  }, [propsOpen]);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open]);

  async function onOk() {
    setLoading(true);
    try {
      const res = await props?.onOk?.();
      if (res !== false) {
        onClose();
      }
    } catch (error) {
      console.log("error: ", error);
    }
    setLoading(false);
  }
  function onClose(e?: any) {
    setLoading(false);
    propsOnClose?.(e);
    if (propsOpen === undefined) {
      setOpen(false);
    }
  }

  let footerNode;
  if (typeof footer === "function" || typeof footer === "undefined") {
    footerNode = (
      <>
        <Button onClick={onClose}>{cancelText}</Button>
        <Button type="primary" onClick={onOk} loading={loading}>
          {okText}
        </Button>
      </>
    );

    if (typeof footer === "function") {
      footerNode = footer(footerNode);
    }
  } else {
    footerNode = footer;
  }

  const triggerDom = useMemo(() => {
    if (!trigger) {
      return null;
    }

    return React.cloneElement(trigger, {
      key: "trigger",
      ...trigger.props,
      onClick: async (e: any) => {
        setOpen(true);
        trigger.props?.onClick?.(e);
      },
    });
  }, [trigger]);

  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    setOpen,
  }));
  return (
    <>
      {triggerDom}
      <Drawer
        className={classnames("drawer-pro-wrapper", className)}
        footer={
          footer !== null && (
            <div className="drawer-footer">
              <Space>{footerNode}</Space>
            </div>
          )
        }
        onClose={onClose}
        open={open}
        {...other}
      />
    </>
  );
}

export default forwardRef(DrawerPro);
