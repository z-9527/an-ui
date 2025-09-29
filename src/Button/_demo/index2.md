# Button

按钮用于开始一个即时操作。

## 代码演示

<demo  title="混合语法 DEMO" react="./basic.tsx" />

## API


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
      <td>type</td>
      <td>按钮类型</td>
      <td><code>primary</code> | <code>default</code> | <code>dashed</code> | <code>text</code> | <code>link</code></td>
      <td><code>default</code></td>
    </tr>
    <tr>
      <td>size</td>
      <td>按钮大小</td>
      <td><code>large</code> | <code>middle</code> | <code>small</code></td>
      <td><code>middle</code></td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>是否禁用</td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>loading</td>
      <td>是否加载中</td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>onClick</td>
      <td>点击按钮时的回调</td>
      <td><code>(event: React.MouseEvent&lt;HTMLButtonElement&gt;) =&gt; void</code></td>
      <td>-</td>
    </tr>
  </tbody>
</table>
