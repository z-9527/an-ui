# 详情组件

适用于展示只读的信息。基于`antd`的 [Descriptions](https://ant-design.antgroup.com/components/descriptions-cn)组件进行二次封装。

## 代码演示

<demo  title="基本用法" description="组件会将config以title和custom进行分组" react="./basic.tsx" />

## API
完全继承[Descriptions](https://ant-design.antgroup.com/components/descriptions-cn#descriptions)的api，在此基础上进行了以下扩展

### DescriptionsProProps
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
      <td>data</td>
      <td>数据源</td>
      <td><code>any</code></td>
      <td></td>
    </tr>
    <tr>
      <td>config</td>
      <td>描述项配置数组</td>
      <td><code>DescriptionsProItem[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>emptyColumnValue</td>
      <td>空值显示内容</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
     <tr>
      <td>labelWidth</td>
      <td>有border时label宽度</td>
      <td><code>React.CSSProperties["width"]</code></td>
      <td>120</td>
    </tr>
  </tbody>
</table>

### DescriptionsProItem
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
      <td>name</td>
      <td>字段名,支持lodash的get方式，如a.b.c</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>hide</td>
      <td>是否隐藏</td>
      <td><code>boolean | ((value: any, data: any) =&gt; boolean)</code></td>
      <td></td>
    </tr>
    <tr>
      <td>title</td>
      <td>标题</td>
      <td><code>React.ReactNode | ((data: any) =&gt; React.ReactNode)</code></td>
      <td></td>
    </tr>
    <tr>
      <td>date</td>
      <td>是否为日期或日期格式字符串</td>
      <td><code>boolean | string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>ellipsis</td>
      <td>内容省略配置</td>
      <td><code>Typography.ParagraphProps["ellipsis"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>type</td>
      <td>自定义类型（如 custom）</td>
      <td><code>"custom"</code></td>
      <td></td>
    </tr>
    <tr>
      <td>children</td>
      <td>自定义内容</td>
      <td><code>React.ReactNode | ((value: any, data: any) =&gt; React.ReactNode)</code></td>
      <td></td>
    </tr>
    <tr>
      <td>render</td>
      <td>自定义渲染函数</td>
      <td><code>(value: any, data: any) =&gt; React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>format</td>
      <td>自定义格式化函数</td>
      <td><code>(value: any, data: any) =&gt; string</code></td>
      <td></td>
    </tr>
  </tbody>
</table>
