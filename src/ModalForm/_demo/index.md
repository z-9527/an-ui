# 弹窗表单

适用于需要在弹窗中进行表单录入的场景。<br/>
提供了 `trigger` 来减少 `state` 的使用（减少因state触发的渲染范围）
## 代码演示 {#demo}

### 基础用法
<demo  title="基础用法" react="./basic.tsx" />

### 新增编辑
<demo  title="新增编辑" react="./edit.tsx" description="调用 ref.open 方法打开弹窗，传入open函数的参数对象会作为表单回显值，当传入open promise函数时会有loading效果" />

### 自定义底部按钮
<demo  title="自定义底部按钮" react="./custom.tsx" />

## API
### ModalForm
完全继承[FormPro](../../FormPro/_demo/)和antd的[Modal](https://ant-design.antgroup.com/components/modal-cn#API)的api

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
      <td>trigger</td>
      <td>触发弹窗的元素</td>
      <td><code>React.ReactElement</code></td>
      <td></td>
    </tr>
    <tr>
      <td>modalProps</td>
      <td>antd Modal 组件属性</td>
      <td><code>ModalProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>formProps</td>
      <td>表单属性</td>
      <td><code>FormProProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>title</td>
      <td>弹窗标题，支持字符串或函数</td>
      <td><code>ModalProps["title"] | (values: any) =&gt; React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>width</td>
      <td>弹窗宽度</td>
      <td><code>ModalProps["width"]</code></td>
      <td>720px</td>
    </tr>
    <tr>
      <td>fieldsConfig</td>
      <td>表单项配置</td>
      <td><code>FormProProps["fieldsConfig"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>open</td>
      <td>弹窗显示状态</td>
      <td><code>ModalProps["open"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>footer</td>
      <td>弹窗底部内容</td>
      <td><code>ModalProps["footer"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>layout</td>
      <td>表单布局方式</td>
      <td><code>FormProProps["layout"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>labelCol</td>
      <td>标签布局属性</td>
      <td><code>FormProProps["labelCol"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>wrapperCol</td>
      <td>控件布局属性</td>
      <td><code>FormProProps["wrapperCol"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>cols</td>
      <td>表单列数</td>
      <td><code>FormProProps["cols"]</code></td>
      <td>{ span: 12 }</td>
    </tr>
    <tr>
      <td>initialValues</td>
      <td>表单初始值</td>
      <td><code>FormProProps["initialValues"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onOk</td>
      <td>确定按钮回调，支持异步</td>
      <td><code>(values: any, editValues?: any) =&gt; Promise&lt;any&gt; | void</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onOpenChange</td>
      <td>弹窗显示状态变化回调</td>
      <td><code>(open: boolean) =&gt; void</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onCancel</td>
      <td>取消按钮回调</td>
      <td><code>() =&gt; void</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

### ModalForm.ref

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
      <td>打开弹窗（可传表单回显值或获取表单回显值的异步函数）</td>
      <td><code>(values?: any &#124; () =&gt; Promise&lt;any&gt;) =&gt; void</code></td>
    </tr>
    <tr>
      <td>close</td>
      <td>关闭弹窗</td>
      <td><code>() =&gt; void</code></td>
    </tr>
    <tr>
      <td>setOpen</td>
      <td>设置弹窗显示状态</td>
      <td><code>(open: boolean) =&gt; void</code></td>
    </tr>
    <tr>
      <td>form</td>
      <td>表单实例（FormPro 的 form）</td>
      <td><code>FormProProps["form"]</code></td>
    </tr>
  </tbody>
</table>
