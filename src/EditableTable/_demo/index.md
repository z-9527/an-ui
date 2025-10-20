# 可编辑表格

可编辑的表格，用于在表格中直接进行数据编辑。在`AntdTable`和`FormPro`中的基础上进行封装

## 代码演示

<demo  title="基础用法" react="./basic.tsx" />

## API

### EditableTableProps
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
      <td>value</td>
      <td>表格数据</td>
      <td><code>any[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onChange</td>
      <td>数据变更回调</td>
      <td><code>(value: any[]) =&gt; void</code></td>
      <td></td>
    </tr>
    <tr>
      <td>columns</td>
      <td>列配置</td>
      <td><code>EditableTableColumnType[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>tableProps</td>
      <td>底层 TableProps 组件属性</td>
      <td><code>TableProps&lt;any&gt;</code></td>
      <td></td>
    </tr>
    <tr>
      <td>formProps</td>
      <td>底层 FormPro 组件属性</td>
      <td><code>FormProProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>addText</td>
      <td>添加按钮文字</td>
      <td><code>React.ReactNode</code></td>
      <td>"添加"</td>
    </tr>
    <tr>
      <td>maxLength</td>
      <td>最大行数，超过最大行数后隐藏添加按钮</td>
      <td><code>number</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

### EditableTableColumnType
继承自`AntdTable`的columns属性和`FormPro`的`FormFieldConfig`属性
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
      <td>render</td>
      <td>自定义渲染函数</td>
      <td><code>(value: any, record: any, index: number, action: EditableTableRef) =&gt; React.ReactNode</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

### EditableTableRef
<table className="table-api">
  <thead>
    <tr>
      <th>属性</th>
      <th>说明</th>
      <th>类型</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>form</td>
      <td>表单实例</td>
      <td><code>FormInstance</code></td>
    </tr>
    <tr>
      <td>onAdd</td>
      <td>添加一行,row是添加行的初始值</td>
      <td><code>(position?: "top" | "bottom", row?: any) =&gt; void</code></td>
    </tr>
    <tr>
      <td>onDelete</td>
      <td>删除一行</td>
      <td><code>(key: string) =&gt; void</code></td>
    </tr>
    <tr>
      <td>onCopy</td>
      <td>复制一行,row是复制行的初始值</td>
      <td><code>(key: string, position?: "top" | "bottom", row?: any) =&gt; void</code></td>
    </tr>
  </tbody>
</table>

