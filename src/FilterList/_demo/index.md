# 搜索列表

适用于需要搜索和列表展示的场景，将搜索表单和表格进行整合，简化开发流程。

## 代码演示 {#demo}

### 基础用法
<demo  title="基础用法" react="./basic.tsx" :reactFiles="['./basic.tsx','./config.ts']" />

### 批量操作

<demo  title="批量操作" react="./batch.tsx" :reactFiles="['./batch.tsx','./config.ts']" />

## API

### FilterList

- `FilterList`是对`FilterForm`和`TablePro`组件的封装
- `formProps`是`FilterForm`可接受的api
- `tableProps`是`TablePro`可接受的api
- 为了便于业务开发，我们将一些常用的`FilterForm`和`TablePro`的api从`formProps`和`tableProps`中提出来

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
      <td>formProps</td>
      <td>搜索表单属性</td>
      <td><code>FilterFormProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>tableProps</td>
      <td>表格属性</td>
      <td><code>TableProProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>fieldsConfig</td>
      <td>搜索表单项配置</td>
      <td><code>FilterFormProps["fieldsConfig"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>formValues</td>
      <td>表单初始值（支持异步）</td>
      <td><code>Record&lt;string, any&gt;</code></td>
      <td></td>
    </tr>
    <tr>
      <td>rowKey</td>
      <td>表格行唯一标识</td>
      <td><code>TableProProps&lt;object&gt;["rowKey"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>columns</td>
      <td>表格列配置</td>
      <td><code>TableProProps&lt;object&gt;["columns"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>frontPagination</td>
      <td>是否前端分页</td>
      <td><code>boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>manual</td>
      <td>是否手动请求数据</td>
      <td><code>boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>batchOperations</td>
      <td>批量操作按钮配置</td>
      <td><code>BatchButtonProps[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>toolBarRender</td>
      <td>工具栏自定义渲染</td>
      <td><code>TableProProps&lt;object&gt;["toolBarRender"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>request</td>
      <td>数据请求方法</td>
      <td><code>(page: any, values: any) =&gt; Promise&lt;any&gt;</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onClear</td>
      <td>清空回调</td>
      <td><code>FilterFormProps["onClear"]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onSearch</td>
      <td>搜索回调</td>
      <td><code>FilterFormProps["onSearch"]</code></td>
      <td></td>
    </tr>
  </tbody>
</table>


### BatchButtonProps
批量操作按钮配置，继承自`antd ButtonProps`，支持以下属性：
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
      <td>confirm</td>
      <td>antd Modal.confirm 方法配置</td>
      <td><code>ModalFuncProps</code></td>
      <td></td>
    </tr>
    <tr>
      <td>completedAction</td>
      <td>操作完成后的刷新方式（reload 刷新当前页，refresh 回到第一页）</td>
      <td><code>"reload" | "refresh"</code></td>
      <td>reload</td>
    </tr>
    <tr>
      <td>render</td>
      <td>自定义按钮渲染</td>
      <td><code>(keys: React.Key[], item: any) =&gt; ReactNode</code></td>
      <td></td>
    </tr>
     <tr>
      <td>onOk</td>
      <td>二次确认按钮，返回Promise有loading效果</td>
      <td><code>(keys: React.Key[]) =&gt; void</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onSuccess</td>
      <td>操作成功后的回调</td>
      <td><code>(keys: React.Key[], item: any) =&gt; void</code></td>
      <td></td>
    </tr>
  </tbody>
</table>


### FilterList.ref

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
      <td>values</td>
      <td>当前表单值</td>
      <td><code>any</code></td>
    </tr>
    <tr>
      <td>setFormValues</td>
      <td>设置表单值</td>
      <td><code>(values: any) =&gt; void</code></td>
    </tr>
    <tr>
      <td>form</td>
      <td>antd Form 实例</td>
      <td><code>FormInstance</code></td>
    </tr>
    <tr>
      <td>selectedRowKeys</td>
      <td>当前选中的行 key</td>
      <td><code>React.Key[]</code></td>
    </tr>
    <tr>
      <td>setSelectedRowKeys</td>
      <td>设置选中的行 key</td>
      <td><code>(keys: React.Key[]) =&gt; void</code></td>
    </tr>
    <tr>
      <td>reload</td>
      <td>刷新表格（保持分页）</td>
      <td><code>() =&gt; void</code></td>
    </tr>
    <tr>
      <td>refresh</td>
      <td>刷新表格（回到第一页）</td>
      <td><code>() =&gt; void</code></td>
    </tr>
  </tbody>
</table>