import { TimePicker as AntdTimePicker } from "antd";
import type {
  TimePickerProps as AntdTimePickerProps,
  TimeRangePickerProps as AntdTimeRangePickerProps,
} from "antd";
import dayjs from "dayjs";
import { useMemo } from "react";

export type TimePickerProps = AntdTimePickerProps &
  AntdTimeRangePickerProps & {
    range?: boolean;
    onChange?: (dateString: string | [string, string]) => void;
  };

function format(v, f = "HH:mm:ss") {
  if (!v) {
    return v;
  }
  if (Array.isArray(v)) {
    return v.filter((i) => i).map((i) => (dayjs.isDayjs(i) ? i : dayjs(i, f)));
  }
  return dayjs.isDayjs(v) ? v : dayjs(v, f);
}

export default function TimePicker(props: TimePickerProps) {
  const { value, range, onChange: propsOnChange, ...rest } = props;
  const newValue = useMemo(() => format(value, props.format), [value]);

  function onChange(date: any, dateString: string | [string, string]) {
    propsOnChange?.(dateString);
  }
  if (range) {
    return (
      <AntdTimePicker.RangePicker
        value={newValue}
        onChange={onChange}
        {...rest}
      />
    );
  }
  return <AntdTimePicker value={newValue} onChange={onChange} {...rest} />;
}
