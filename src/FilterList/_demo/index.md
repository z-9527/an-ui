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