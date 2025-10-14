# 高级表单

基于[AntdForm](https://ant-design.antgroup.com/components/form-cn#form)组件封装，在此基础上提供了以下功能：

- 结合Col内置多列布局
- 配置化表单项（支持多种表单项类型、表单项联动、表单项依赖、表单项自定义渲染）
- 添加一些表单项默认行为（placeholder、allowClear等）
- 扩展了部分表单组件功能（request、lastValue）
- typescript友好

通过配置项快速生成表单，减少重复代码。
核心在于表单项的配置<code>FormFieldConfig[]</code>

```tsx
// 表单主要是3层结构，对应着表单配置
<Form>
  <Form.Item>
    <Input />
  </Form.Item>
</Form>

```

```ts
// FormFieldConfig[] 对应上面的2、3层结构
[
   {
      // 这里是FormItem可接受的props，并在此基础上进行了扩展
      type: "input",
      label: "名称",
      name: "name",
      required: true,
      templateOptions:{
        ...// 这里是表单组件可接受的props，比如InputProps，并在此基础上进行了扩展
      }
  },
]

```

``FormItem``主要扩展了4个属性：``hide``、``readOnly``、``disabled``、``required``，这4个属性支持布尔值和函数（函数主要是为了支持表单联动），函数的参数是当前表单值和额外传给表单项的参数。

``templateOptions``主要扩展了``request``属性，支持接口获取options。支持request的组件：``Select``、``Cascader``、``TreeSelect``、``Radio``、``Checkbox``

```ts
...
{
      type: "select",
      name: "name",
      label: "选择框",
      templateOptions: {
        request() {
          return request.post("/api/getOptions");
        },
      },
},
...
```


## 代码演示 {#demo}

### 基础用法
<demo  title="基础用法" react="./basic.tsx" />

### 表单分组
<demo  title="表单分组" react="./group.tsx"  :reactFiles="['./group.tsx', './group.less']" description="group有两种使用场景，ui分组和字段分组，group配置name时，会自动生成属性名包裹子字段" />


### 动态表单
<demo  title="动态表单" react="./repeat.tsx"  :reactFiles="['./repeat.tsx', './repeat.less']" description="repeat用于动态生成一组相同的表单项，支持增删操作。样式可自己定制" />

### 表单联动
<demo  title="表单联动" react="./relative.tsx"  :reactFiles="['./relative.tsx']" description="通过hide、readonly、disabled、required等属性的函数形式，实现表单联动。注意：需要配置dependencies,否则不会触发render" />

### 远程加载选项
<demo  title="远程加载选项" react="./request.tsx"  :reactFiles="['./request.tsx','./services.ts']" description="通过templateOptions.request配置接口获取选项。支持request的组件：Select、Cascader、TreeSelect、Radio、Checkbox。组件在初始化时会自动触发请求" />

### 自定义表单项
<demo  title="自定义表单项" react="./custom.tsx"  :reactFiles="['./custom.tsx']" description="自定义表单项、自定义表单控件（参考：<a target='_blank' href='https://ant-design.antgroup.com/components/form-cn#form-demo-customized-form-controls'>antd自定义表单控件</a>）" />

### 所有表单项类型
<demo  title="所有表单项类型" react="./all.tsx"  :reactFiles="['./all.tsx']" description="支持的表单项类型" />

## API

### FormPro
完全继承[AntdForm](https://ant-design.antgroup.com/components/form-cn#form)的api，在此基础上进行了以下扩展


<table className="table-api">
  <thead>
    <tr>
      <th>参数</th>
      <th>说明</th>
      <th>类型</th>
      <th>默认值</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>cols</td>
      <td>表单项布局的列属性</td>
      <td><code>ColProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>gutter</td>
      <td>表单项之间的间距</td>
      <td><code>RowProps["gutter"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>fieldsConfig</td>
      <td>表单字段配置数组</td>
      <td><code>FormFieldConfig[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>fieldComponents</td>
      <td>自定义表单项组件集合</td>
      <td><code>Record&lt;string, React.FC&gt;</code></td>
      <td></td>
    </tr>
    <tr>
      <td>formExtra</td>
      <td>额外传给表单项的参数,主要用途在表单联动时使用</td>
      <td><code>any</code></td>
      <td></td>
    </tr>
    <tr>
      <td>readOnly</td>
      <td>是否只读，优先级小于表单项的readOnly</td>
      <td><code>boolean</code></td>
      <td></td>
    </tr>
  </tbody>
</table>


### FormFieldConfig
完全继承[AntdFormItem](https://ant-design.antgroup.com/components/form-cn#formitem)的api，在此基础上进行了以下扩展


<table className="table-api">
  <thead>
    <tr>
      <th>参数</th>
      <th>说明</th>
      <th>类型</th>
      <th>默认值</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>cols</td>
      <td>表单项布局的列属性，优先级大于FormPro的cols</td>
      <td><code>ColProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>gutter</td>
      <td>表单项之间的间距</td>
      <td><code>RowProps["gutter"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>hide</td>
      <td>是否隐藏（不渲染）</td>
      <td><code>boolean | (values, formExtra, index) =&gt; boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>readOnly</td>
      <td>是否只读</td>
      <td><code>boolean | (values, formExtra, index) =&gt; boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>是否禁用</td>
      <td><code>boolean | (values, formExtra, index) =&gt; boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>required</td>
      <td>是否必填</td>
      <td><code>boolean | (values, formExtra, index) =&gt; boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>type</td>
      <td>表单项类型</td>
      <td>
        <code>
          "input" | "search" | "textarea" | "select" | "cascader" | "checkbox" | "inputNumber" | "date" | "radio" | "switch" | "time" | "treeSelect" | "color" | "upload" | "autoComplete" | "custom" | "group" | "repeat"
        </code>
      </td>
      <td>input</td>
    </tr>
    <tr>
      <td>templateOptions</td>
      <td>表单项组件属性（不同类型对应不同组件的 props）,支持函数形式</td>
      <td>
        <code>
          InputProps / TextAreaProps / SelectProps / CascaderProps / CheckboxProps / InputNumberProps / DatePickerProps / RadioProps / SwitchProps / TimePickerProps / TreeSelectProps / ColorPickerProps / UploadProps / AutoCompleteProps / { children?: React.ReactNode } | (values, formExtra) =&gt; 对应Props
        </code>
      </td>
      <td></td>
    </tr>
    <tr>
      <td>children</td>
      <td>group或repeat的表单项配置</td>
      <td><code>FormFieldConfig[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>title</td>
      <td>group或repeat类型的标题</td>
      <td><code>React.ReactNode | (index: number) =&gt; React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>childrenCols</td>
      <td>group或repeat类型的子项列属性</td>
      <td><code>ColProps</code></td>
      <td>FormPro的Cols</td>
    </tr>
    <tr>
      <td>maxLength</td>
      <td>大于maxLength时，repeat不显示添加行按钮</td>
      <td><code>number</code></td>
      <td></td>
    </tr>
    <tr>
      <td>minLength</td>
      <td>小于minLength时，repeat不显示删除行按钮</td>
      <td><code>number</code></td>
      <td></td>
    </tr>
    <tr>
      <td>addButtonProps</td>
      <td>repeat新增按钮配置</td>
      <td><code>ButtonProps</code></td>
      <td></td>
    </tr>
  </tbody>
</table>



