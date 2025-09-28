/* eslint-disable @typescript-eslint/no-unused-vars */
import { Button, Form, Input, Select } from "antd";
import FormPro, { FormProProps } from "../index";
import Container from "../../_utils/container";
import { useState } from "react";
import { last } from "lodash-es";

type Currency = "rmb" | "dollar";

interface PriceValue {
  number?: number;
  currency?: Currency;
}

interface PriceInputProps {
  id?: string;
  value?: PriceValue;
  onChange?: (value: PriceValue) => void;
}

const PriceInput: React.FC<PriceInputProps> = (props) => {
  // eslint-disable-next-line react/prop-types
  const { id, value = {}, onChange } = props;
  const [number, setNumber] = useState<number>();
  const [currency, setCurrency] = useState<Currency>("rmb");

  const triggerChange = (changedValue: {
    number?: number;
    currency?: Currency;
  }) => {
    onChange?.({ number, currency, ...value, ...changedValue });
  };

  const onNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newNumber = parseInt(e.target.value, 10);
    if (Number.isNaN(number)) {
      return;
    }
    if (!("number" in value)) {
      setNumber(newNumber);
    }
    triggerChange({ number: newNumber });
  };

  const onCurrencyChange = (newCurrency: Currency) => {
    if (!("currency" in value)) {
      setCurrency(newCurrency);
    }
    triggerChange({ currency: newCurrency });
  };

  return (
    <span id={id}>
      <Input
        type="text"
        value={value.number || number}
        onChange={onNumberChange}
        style={{ width: 100 }}
        placeholder="请输入金额"
      />
      <Select
        value={value.currency || currency}
        style={{ width: 80, margin: "0 8px" }}
        onChange={onCurrencyChange}
      >
        <Select.Option value="rmb">RMB</Select.Option>
        <Select.Option value="dollar">Dollar</Select.Option>
      </Select>
    </span>
  );
};

export default function Demo() {
  const [form] = Form.useForm();
  const fieldsConfig: FormProProps["fieldsConfig"] = [
    { type: "input", name: "name", label: "名称" },
    {
      type: "custom",
      label: " ",
      templateOptions: {
        children: <Button>自定义按钮</Button>,
      },
    },
    {
      type: "price",
      label: "价格",
      name: "price",
    },
  ];
  function onSubmit() {
    form.validateFields().then((values) => {
      console.log("values", values);
    });
  }
  return (
    <Container>
      <FormPro
        form={form}
        fieldsConfig={fieldsConfig}
        cols={{ span: 12 }}
        fieldComponents={{ price: PriceInput }}
      />
      <Button type="primary" onClick={onSubmit}>
        提交
      </Button>
    </Container>
  );
}
