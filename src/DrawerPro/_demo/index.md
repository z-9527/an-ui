# 抽屉

`antd`的抽屉并不提供底部按钮功能；而`DrawerPro`在此基础上增加了底部按钮<br/>
提供了 `trigger` 来减少 `state` 的使用（减少因state触发的渲染范围）


## 代码演示 {#demo}

### 基础用法
<demo  title="基础用法" react="./basic.tsx" />

### 自定义底部按钮
<demo  title="自定义底部按钮" react="./custom.tsx" />

## API

### DrawerPro
完全继承[AntdDrawer](https://ant-design.antgroup.com/components/drawer-cn)的api，在此基础上进行了以下扩展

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
      <td>cancelText</td>
      <td>取消按钮文本</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>okText</td>
      <td>确定按钮文本</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>footer</td>
      <td>自定义底部内容</td>
      <td><code>((originNode: React.ReactNode) =&gt; React.ReactNode) &#124; React.ReactNode &#124; null</code></td>
      <td></td>
    </tr>
    <tr>
      <td>trigger</td>
      <td>触发抽屉显示的元素</td>
      <td><code>React.ReactElement</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onOk</td>
      <td>点击确定按钮回调，支持异步</td>
      <td><code>() =&gt; Promise&lt;boolean&gt; &#124; unknown</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onOpenChange</td>
      <td>抽屉显示状态变化回调</td>
      <td><code>(open: boolean) =&gt; void</code></td>
      <td></td>
    </tr>
  </tbody>
</table>


### DrawerPro.ref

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
      <td>open</td>
      <td>打开弹窗</td>
      <td><code>() =&gt; void</code></td>
    </tr>
    <tr>
      <td>setOpen</td>
      <td>设置弹窗显示状态</td>
      <td><code>(open: boolean) =&gt; void</code></td>
    </tr>
  </tbody>
</table>
