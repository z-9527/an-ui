import { Form, Modal } from "antd";
import classnames from "classnames";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import "./index.less";
import { ModalFormProps, ModalFormRef } from "./interface";
import FormPro from "../FormPro";

function ModalForm(props: ModalFormProps, ref: React.Ref<ModalFormRef>) {
  const {
    trigger,
    modalProps,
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
    onOpenChange,
    onOk,
    onCancel: propsOnCancel,
  } = props;
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState<any>(propsTitle);
  const [editValues, setEditValues] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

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
    setLoading(true);
    try {
      const res = await onOk?.(values, editValues);
      if (res !== false) {
        onCancel();
      }
    } catch {
      /* empty */
    }
    setLoading(false);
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
    propsOnCancel?.();
  }

  async function onOpen(values?: any) {
    setOpenValue(true);
    let data = values;
    if (typeof data === "function") {
      try {
        setModalLoading(true);
        data = await values();
      } catch (error) {
        console.log("error: ", error);
      }
      setModalLoading(false);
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
      <Modal
        title={title}
        width={width}
        open={open}
        onCancel={onCancel}
        onOk={onSubmit}
        okButtonProps={{ loading }}
        footer={footer}
        loading={modalLoading}
        {...modalProps}
        wrapClassName={classnames("modal-form-wrap", modalProps?.wrapClassName)}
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
      </Modal>
    </>
  );
}

export default forwardRef(ModalForm);
