import { DatePicker as AntdDatePicker } from "antd";
import type { DatePickerProps as AntdDatePickerProps } from "antd";
import { RangePickerProps } from "antd/es/date-picker";
import dayjs from "dayjs";
import { useMemo } from "react";

export type DatePickerProps = AntdDatePickerProps &
  RangePickerProps & {
    range?: boolean;
    onChange?: (dateString: string | [string, string]) => void;
  };

function format(v) {
  if (!v) {
    return v;
  }
  if (Array.isArray(v)) {
    return v.filter((i) => i).map((i) => (dayjs.isDayjs(i) ? i : dayjs(i)));
  }
  return dayjs.isDayjs(v) ? v : dayjs(v);
}

export default function DatePicker(props: DatePickerProps) {
  const { range, style, value, onChange: propsOnChange, ...rest } = props;
  const newValue = useMemo(() => format(value), [value]);
  function onChange(date: any, dateString: string | [string, string]) {
    propsOnChange?.(dateString);
  }
  if (range) {
    return (
      <AntdDatePicker.RangePicker
        style={{ width: "100%", ...style }}
        value={newValue}
        onChange={onChange}
        {...rest}
      />
    );
  }
  return (
    <AntdDatePicker
      style={{ width: "100%", ...style }}
      value={newValue}
      onChange={onChange}
      {...rest}
    />
  );
}
