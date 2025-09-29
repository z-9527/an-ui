import { Form } from "antd";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import DrawerPro from "../DrawerPro";
import FormPro from "../FormPro";
import { DrawerFormProps, DrawerFormRef } from "./interface";

function DrawerForm(props: DrawerFormProps, ref: React.Ref<DrawerFormRef>) {
  const {
    trigger,
    drawerProps,
    formProps,
    title: propsTitle,
    width = 720,
    fieldsConfig,
    open: propsOpen,
    footer,
    layout,
    labelCol,
    wrapperCol,
    cols = { span: 12 },
    initialValues,
    onOk,
    onOpenChange,
    onClose,
  } = props;
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [title, setTitle] = useState<any>();
  const [editValues, setEditValues] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof propsOpen === "boolean") {
      setOpen(propsOpen);
    }
  }, [propsOpen]);

  const triggerDom = useMemo(() => {
    if (!trigger) {
      return null;
    }

    return React.cloneElement(trigger, {
      key: "trigger",
      ...trigger.props,
      onClick: async (e: any) => {
        onOpen();
        trigger.props?.onClick?.(e);
      },
    });
  }, [trigger]);

  async function onSubmit() {
    const values = await form.validateFields();
    return await onOk?.(values, editValues);
  }

  function setOpenValue(flag: boolean) {
    if (propsOpen === undefined) {
      setOpen(flag);
    } else {
      onOpenChange?.(flag);
    }
  }

  function onCancel() {
    setOpenValue(false);
    form.resetFields();
    onClose?.();
  }

  async function onOpen(values?: any) {
    setOpenValue(true);
    let data = values;
    if (typeof data === "function") {
      try {
        setLoading(true);
        data = await values();
      } catch (error) {
        console.log("error: ", error);
      }
      setLoading(false);
    }
    form.setFieldsValue(data);
    let t = propsTitle;
    if (typeof propsTitle === "function") {
      t = propsTitle(data);
    }
    setTitle(t);
    setEditValues(data);
  }

  useImperativeHandle(ref, () => ({
    open: onOpen,
    close: onCancel,
    setOpen,
    form,
  }));

  return (
    <>
      {triggerDom}
      <DrawerPro
        title={title}
        width={width}
        open={open}
        onClose={onCancel}
        onOk={onSubmit}
        footer={footer}
        loading={loading}
        {...drawerProps}
      >
        <FormPro
          cols={cols}
          layout={layout}
          labelCol={labelCol}
          wrapperCol={wrapperCol}
          fieldsConfig={fieldsConfig}
          form={form}
          initialValues={initialValues}
          {...formProps}
        />
      </DrawerPro>
    </>
  );
}

export default forwardRef(DrawerForm);
