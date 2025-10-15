# 文件列表预览

适用于文件列表的预览，支持`image`、`video`、`pdf`类型的预览。

## 代码演示

<demo  title="基础用法" description="基础文件列表预览；可通过type属性指定预览类型，不指定时则根据文件类型自动判断" react="./basic.tsx" />

## API
### FileListViewProps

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
      <td>files</td>
      <td>文件列表</td>
      <td><code>File[]</code></td>
      <td></td>
    </tr>
    <tr>
      <td>type</td>
      <td>展示风格（图片风格或文件风格）</td>
      <td><code>"image" | "file"</code></td>
      <td></td>
    </tr>
    <tr>
      <td>showDownload</td>
      <td>是否显示下载按钮</td>
      <td><code>boolean</code></td>
      <td></td>
    </tr>
    <tr>
      <td>onDownload</td>
      <td>下载回调</td>
      <td><code>(file: File) =&gt; void</code></td>
      <td></td>
    </tr>
  </tbody>
</table>

### File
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
      <td>name</td>
      <td>文件名</td>
      <td><code>string</code></td>
    </tr>
    <tr>
      <td>url</td>
      <td>文件链接</td>
      <td><code>string</code></td>
    </tr>
    <tr>
      <td>size</td>
      <td>文件大小（字节）</td>
      <td><code>number</code></td>
    </tr>
  </tbody>
</table>
