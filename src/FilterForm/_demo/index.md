# 搜索表单

`FilterForm`是在`FormPro`的基础之上进行了封装，主要用于搜索场景。提供了布局、搜索、重置、折叠等功能。

## 代码演示

<demo  title="基础用法" react="./basic.tsx" description="对日期范围的值进行了处理：当没有设置时分秒时默认起始时间为0点，结束时间为23:59:59" />

## API

### FilterForm
完全继承[FormPro](../../FormPro/_demo/)的api，在此基础上进行了以下扩展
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
      <td>className</td>
      <td>自定义样式类名</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>style</td>
      <td>自定义样式</td>
      <td><code>React.CSSProperties</code></td>
      <td></td>
    </tr>
    <tr>
      <td>foldRow</td>
      <td>折叠行数，默认为 1，假值为不折叠</td>
      <td><code>number</code></td>
      <td>1</td>
    </tr>
    <tr>
      <td>searchText</td>
      <td>搜索按钮文本</td>
      <td><code>string</code></td>
      <td>查询</td>
    </tr>
    <tr>
      <td>clearText</td>
      <td>清空按钮文本</td>
      <td><code>string</code></td>
      <td>重置</td>
    </tr>
    <tr>
      <td>collapse</td>
      <td>是否折叠</td>
      <td><code>boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onSearch</td>
      <td>搜索回调</td>
      <td><code>(values: any) =&gt; unknown</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onClear</td>
      <td>清空回调</td>
      <td><code>(values: any) =&gt; unknown</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onCollapse</td>
      <td>折叠状态变化回调</td>
      <td><code>(collapse: boolean) =&gt; unknown</code></td>
      <td></td>
    </tr>
  </tbody>
</table>


