# 高级表格

基于[AntdTable](https://ant-design.antgroup.com/components/table-cn#table)组件封装，在此基础上提供了以下功能：

- 内置后端分页逻辑
- 新增表格操作功能
  - 支持表格列设置
  - 支持表格全屏
  - 支持表格刷新
  - 支持表格密度调整
- 扩展了表格列配置

## 代码演示
<demo  title="基本用法" react="./basic.tsx" />


## API

### TablePro
完全继承[AntdTable](https://ant-design.antgroup.com/components/table-cn#table)的api，在此基础上进行了以下扩展

<table class="table-api">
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
      <td>组件自定义样式类名</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>style</td>
      <td>组件自定义样式</td>
      <td><code>React.CSSProperties</code></td>
      <td></td>
    </tr>
    <tr>
      <td>title</td>
      <td>表格标题</td>
      <td><code>React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>frontPagination</td>
      <td>是否前端分页</td>
      <td><code>boolean</code></td>
      <td>false</td>
    </tr>
    <tr>
      <td>columns</td>
      <td>表格列配置</td>
      <td><code>TableColumnProType&lt;RecordType&gt;[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>showSetting</td>
      <td>是否显示setting按钮</td>
      <td><code>boolean</code></td>
      <td>true</td>
    </tr>
    <tr>
      <td>cacheKey</td>
      <td>列操作缓存key，存放到localStorage中</td>
      <td><code>string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>emptyColumnValue</td>
      <td>列空数据时显示内容</td>
      <td><code>React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>toolBarRender</td>
      <td>工具栏渲染函数</td>
      <td><code>() =&gt; React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>request</td>
      <td>获取dataSource的方法，内部自动处理分页和loading</td>
      <td><code>(params?: RequestParams) =&gt; Promise&#60;{ data: any[]; total: number } &#124; any[]&#62;</code></td>
      <td></td>
    </tr>
  </tbody>
</table>



### TableProColumn
完全继承[AntdTableColumn](https://ant-design.antgroup.com/components/table-cn#column)的api，在此基础上进行了以下扩展


<table class="table-api">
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
      <td>date</td>
      <td>是否为日期列，为true时默认值格式化为年月日时分秒，为string时以string格式化</td>
      <td><code>boolean | string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>message</td>
      <td>列表头说明</td>
      <td><code>React.ReactNode</code></td>
      <td></td>
    </tr>
    <tr>
      <td>format</td>
      <td>格式化文本，和render的区别是可以保留ellipsis和tooltip</td>
      <td><code>(value: any, record: T, index: number) =&gt; string</code></td>
      <td></td>
    </tr>
    <tr>
      <td>ellipsis</td>
      <td>超出省略配置，默认有省略和tooltip提示</td>
      <td><code>boolean | { showTitle?: boolean; rows?: number }</code></td>
      <td>{rows: 1}</td>
    </tr>
     <tr>
      <td>dataIndex</td>
      <td>列数据在数据项中对应的路径，支持lodash的get方式，如a.b.c</td>
      <td><code>string | string[]</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

### TablePro.ref

<table class="table-api">
  <thead>
    <tr>
      <th>参数</th>
      <th>说明</th>
      <th>类型</th>
      <th></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>reload</td>
      <td>表格数据重载方法,回到第一页数据</td>
      <td><code>()=>void</code></td>
      <td></td>
    </tr>
    <tr>
      <td>refresh</td>
      <td>表格数据刷新方法,请求当前页数据</td>
      <td><code>()=>void</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

