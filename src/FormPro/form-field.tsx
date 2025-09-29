import { Col, Form } from "antd";
import { FormFieldConfig } from "./interface";
import Input from "./Input";
import Repeat from "./repeat";
import Select from "./select";
import Cascader from "./cascader";
import Checkbox from "./checkbox";
import InputNumber from "./input-number";
import DatePicker from "./date-picker";
import Radio from "./radio";
import Switch from "./switch";
import TimePicker from "./time-picker";
import TreeSelect from "./tree-select";
import ColorPicker from "./color";
import Custom from "./custom";
import Upload from "./upload";
import Group from "./group";
import AutoComplete from "./auto-complete";

const FIELD_MAP = {
  input: Input,
  search: Input.Search,
  textarea: Input.TextArea,
  inputNumber: InputNumber,
  autoComplete: AutoComplete,
  select: Select,
  repeat: Repeat,
  cascader: Cascader,
  checkbox: Checkbox,
  date: DatePicker,
  radio: Radio,
  switch: Switch,
  time: TimePicker,
  treeSelect: TreeSelect,
  color: ColorPicker,
  custom: Custom,
  upload: Upload,
  group: Group,
};

function getValueFunc(func) {
  if (typeof func === "function") {
    return func;
  }
  return () => func;
}

export default function FormField(props: FormFieldConfig) {
  const {
    type = "input",
    cols,
    templateOptions = {},
    fieldComponents,
    formExtra,
    rules: rulesProps = [],
    hide,
    readOnly,
    disabled,
    required: propsRequired,
    label: propsLabel,
    ...rest
  } = props;

  const FieldComponent: any = { ...FIELD_MAP, ...fieldComponents }[type];
  const form = Form.useFormInstance();
  const fromValues = form.getFieldsValue(true);
  const required = getValueFunc(propsRequired)(fromValues, formExtra);
  const rules = required ? [{ required: true }, ...rulesProps] : rulesProps;
  const depValues = props.dependencies?.map(
    (item) => Form.useWatch(item, form), // dependencies只能监听校验状态，但是FormField不会render，需要手动监听一下
  );
  const label = getValueFunc(propsLabel)(fromValues, formExtra);

  if (getValueFunc(hide)(fromValues, formExtra) || !FieldComponent) {
    return null;
  }

  if (getValueFunc(readOnly)(fromValues, formExtra)) {
    return (
      <Col {...cols}>
        <Form.Item rules={rules} label={label} {...rest}>
          <span>{fromValues[rest.name]}</span>
        </Form.Item>
      </Col>
    );
  }

  if (["group", "repeat"].includes(type)) {
    return (
      <Col {...cols}>
        <FieldComponent
          formExtra={formExtra}
          label={label}
          required={required}
          {...rest}
        />
      </Col>
    );
  }

  return (
    <Col {...cols}>
      <Form.Item rules={rules} label={label} {...rest}>
        <FieldComponent
          key={JSON.stringify(depValues) + JSON.stringify(formExtra)} // 监听依赖项变化
          disabled={getValueFunc(disabled)(fromValues, formExtra)}
          {...getValueFunc(templateOptions)(fromValues, formExtra)}
        />
      </Form.Item>
    </Col>
  );
}
