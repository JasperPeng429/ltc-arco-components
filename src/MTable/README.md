# MTable 可编辑表格

基于 Arco Design Table 的增强表格组件，支持行内编辑、汇总栏、排序、行选择工具栏等功能，开箱即用。

## 特性

- 行内编辑：支持单元格级别的编辑态切换，自定义编辑组件
- 汇总栏：传入汇总数据自动渲染，支持自定义汇总渲染
- 排序受控：排序状态完全受控，支持自定义排序字段映射
- 行选择工具栏：选中行后底部弹出操作栏，支持自定义操作按钮
- 列配置面板（ColumnsSet）：支持列的显隐、拖拽排序、固定，配置持久化到 localStorage
- 内置渲染工具：提供省略文本、富文本、标签、统计数据等常用渲染函数
- 零 CSS 文件：基于 styled-components，无需额外引入样式文件
- 国际化：所有文案支持自定义覆盖

## 安装

```bash
npm install @mac-arco-components/core
```

前置依赖（peerDependencies）：

- `@arco-design/web-react` >= 2.0.0
- `react` >= 17.0.0
- `react-dom` >= 17.0.0

## 基础用法

```tsx
import { MTable } from '@mac-arco-components/core';

const columns = [
  { title: '姓名', dataIndex: 'name', width: 120 },
  { title: '年龄', dataIndex: 'age', width: 100, sorter: true },
  { title: '地址', dataIndex: 'address', width: 200 },
];

const dataSource = [
  { key: '1', name: '张三', age: 28, address: '北京市朝阳区' },
  { key: '2', name: '李四', age: 32, address: '上海市浦东新区' },
];

function App() {
  return (
    <MTable
      dataSource={dataSource}
      columns={columns}
      isReadonly={true}
      pagination={{ total: 100, current: 1, pageSize: 10 }}
      onSearch={({ pageParams, sortParams }) => {
        console.log('分页参数:', pageParams);
        console.log('排序参数:', sortParams);
      }}
    />
  );
}
```

## 行内编辑

```tsx
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    editable: true, // 开启编辑
    editRequired: true, // 必填标记
  },
  {
    title: '状态',
    dataIndex: 'status',
    editable: true,
    editFormItem: (value, record, onChange) => (
      <Select
        value={value}
        options={[
          { label: '启用', value: 'active' },
          { label: '禁用', value: 'inactive' },
        ]}
        onChange={onChange}
      />
    ),
  },
  {
    title: '备注',
    dataIndex: 'remark',
    // 条件编辑：仅状态为 active 时可编辑
    editableFn: (record) => record.status === 'active',
    editRules: [{ maxLength: 100, message: '最多100字' }],
  },
];

<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={false} // 关闭只读模式，启用编辑
  onSave={({ row, values }) => {
    console.log('保存行:', row);
    console.log('变更值:', values);
    // 调用 API 保存
  }}
/>
```

## 汇总栏

```tsx
const summaryData = {
  name: '合计',
  age: 156,
  score: 89.5,
};

<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
  summaryData={summaryData} // 传入即自动渲染汇总行
  scroll={{ y: 400 }} // 汇总栏固定在顶部，需设置 scroll.y
/>
```

自定义汇总渲染：

```tsx
const columns = [
  {
    title: '得分',
    dataIndex: 'score',
    summaryRender: (val, allSummary) => (
      <span style={{ color: val > 80 ? 'green' : 'red' }}>
        平均: {val}
      </span>
    ),
  },
];
```

## 行选择工具栏

```tsx
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
  rowSelection={{
    type: 'checkbox',
    checkAll: true,
  }}
  rowSelectActionRender={(selectedRowKeys, selectedRows) => (
    <>
      <Button type="text" onClick={() => handleBatchDelete(selectedRowKeys)}>
        批量删除
      </Button>
      <Button type="text" onClick={() => handleBatchExport(selectedRows)}>
        批量导出
      </Button>
    </>
  )}
/>
```

**使用说明：**
- 传入 `rowSelection` 属性启用行选择功能（继承自 Arco Design TableProps）
- 选中行后，表格上方会显示操作区域，展示已选数量和取消选择按钮
- 通过 `rowSelectActionRender` 自定义操作按钮，接收 `selectedRowKeys` 和 `selectedRows` 参数
- 组件内部自动管理选中状态，并设置默认的 `columnWidth: 60`
- `rowSelection.onChange` 会同步触发外部传入的回调
- 设置 `showDefaultRowSelection={false}` 可以隐藏默认的行选择区域，完全自定义展示方式

**完全自定义行选择展示：**
```tsx
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
  rowSelection={{
    type: 'checkbox',
    checkAll: true,
    onChange: (selectedRowKeys, selectedRows) => {
      // 在这里自定义处理选中状态
      setMySelectedKeys(selectedRowKeys);
    },
  }}
  showDefaultRowSelection={false} // 隐藏默认区域
/>

{/* 自定义展示选中状态的位置和样式 */}
{mySelectedKeys.length > 0 && (
  <div style={{ margin: '10px 0' }}>
    <Tag>已选择 {mySelectedKeys.length} 项</Tag>
    <Button onClick={() => handleCustomAction()}>自定义操作</Button>
  </div>
)}
```

## 列配置面板（ColumnsSet）

```tsx
import { MTable } from '@mac-arco-components/core';
const { ColumnsSet } = MTable;

function App() {
  const [currentColumns, setCurrentColumns] = useState([]);

  const originColumns = useMemo(() => [
    { title: '姓名', dataIndex: 'name', width: 120 },
    { title: '年龄', dataIndex: 'age', width: 100 },
    { title: '地址', dataIndex: 'address', width: 200 },
    { title: '备注', dataIndex: 'remark', hideDefault: true }, // 默认隐藏
  ], []);

  return (
    <div>
      <ColumnsSet
        storageKey="my_table_columns"
        version={1}
        columns={originColumns}
        onChange={setCurrentColumns}
      />
      <MTable
        dataSource={dataSource}
        columns={currentColumns}
        isReadonly={true}
      />
    </div>
  );
}
```

## 内置渲染工具函数

从 `@mac-arco-components/core` 导出，可直接用于列的 `render` 方法。

```tsx
import {
  renderLimitTextData,
  renderFullTextData,
  renderTagsData,
  renderAggregationTextData,
  renderStatisticData,
} from '@mac-arco-components/core';

const columns = [
  {
    title: '名称',
    dataIndex: 'name',
    render: (col) => renderLimitTextData({ value: col, oneLine: true }),
  },
  {
    title: '备注',
    dataIndex: 'remark',
    render: (col) => renderFullTextData({ value: col }),
  },
  {
    title: '标签',
    dataIndex: 'tags',
    render: (col) => renderTagsData({ values: col, limit: 2 }),
  },
  {
    title: '销售额',
    dataIndex: 'sales',
    render: (col) => renderStatisticData({ value: col, type: 'NUMBER' }),
  },
  {
    title: '增长率',
    dataIndex: 'growth',
    render: (col) => renderStatisticData({
      value: col,
      type: 'PERCENT',
      showColor: true,
    }),
  },
];
```

### 渲染函数说明

| 函数 | 说明 | 参数 |
|------|------|------|
| `renderLimitTextData` | 省略文本，hover 显示完整内容 | `value`, `oneLine?`, `fontBold?`, `getPopupContainer?` |
| `renderFullTextData` | 富文本渲染，支持 HTML 内容 | `value`, `getPopupContainer?` |
| `renderTagsData` | 标签列表，超出折叠 | `values`, `tagColor?`, `limit?`, `maxWidth?`, `getPopupContainer?` |
| `renderAggregationTextData` | 聚合文本（主值 + 副值） | `mainValue`, `subText`, `subValue` |
| `renderStatisticData` | 统计数据渲染 | `value`, `type?`, `showColor?`, `precision?` |

### renderStatisticData type 说明

| type | 说明 | 默认精度 |
|------|------|---------|
| `NUMBER` | 整数，千分位格式 | 0 |
| `FLOAT` | 浮点数，千分位格式 | 2 |
| `PERCENT` | 百分比（传入小数，自动 ×100） | 2 |
| `PROGRESS_CIRCLE` | 环形进度条 | - |

## API

### MTable Props

继承 Arco Design `TableProps`，额外支持：

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| dataSource | `any[]` | 是 | — | 表格数据 |
| columns | `MTableColProps[]` | 是 | — | 列配置 |
| isReadonly | `boolean` | 是 | — | 是否只读（只读模式不渲染编辑组件，提升性能） |
| summaryData | `object` | 否 | — | 汇总数据，传入则渲染汇总行 |
| pagination | `PaginationProps` | 否 | — | 分页配置，传 false 隐藏分页 |
| pageFieldNames | `PageFieldNames` | 否 | `{ page: 'page', limit: 'limit' }` | 自定义分页参数字段名 |
| sortFieldNames | `SortFieldNames` | 否 | `{ orderBy: 'orderBy', order: 'order', ascValue: 'ASC', descValue: 'DESC' }` | 自定义排序参数字段名 |
| locale | `Record<string, string>` | 否 | — | 国际化覆盖 |
| onSearch | `({ pageParams, sortParams }) => void` | 否 | — | 翻页/排序回调 |
| onSave | `({ row, values }) => void` | 否 | — | 单元格编辑保存回调 |
| rowSelection | `TableRowSelection` | 否 | — | 行选择配置（继承自 Arco TableProps），组件内部会自动管理 selectedRowKeys |
| rowSelectActionRender | `(keys, rows) => ReactNode` | 否 | — | 行选择自定义操作按钮渲染，配合 rowSelection 使用 |
| showDefaultRowSelection | `boolean` | 否 | `true` | 是否显示默认的行选择区域（已选数量、取消按钮），设为 false 可完全自定义 |
| getPopupContainer | `() => HTMLElement` | 否 | — | 弹出层挂载容器 |

### MTableColProps

继承 Arco Design `ColumnProps`，额外支持：

| 属性 | 类型 | 说明 |
|------|------|------|
| titleTips | `ReactElement \| string` | 标题后的提示图标 |
| editable | `boolean` | 是否可编辑 |
| editableFn | `(record) => boolean` | 条件编辑判断函数 |
| editRequired | `boolean` | 是否必填（显示红色 * 标记） |
| editRules | `RulesProps[]` | 编辑态表单校验规则 |
| editFormItem | `(value, record, onChange) => ReactNode` | 自定义编辑组件 |
| summaryRender | `(val, allSummary) => ReactNode` | 自定义汇总栏渲染 |
| hideDefault | `boolean` | 是否默认隐藏（配合 ColumnsSet 使用） |

### MTableColumnsSet Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| storageKey | `string` | 是 | — | localStorage 存储 key |
| version | `number` | 否 | `1` | 缓存版本号，变更时自动失效旧缓存 |
| columns | `MTableColProps[]` | 是 | — | 原始列定义（需 useMemo 包裹） |
| extraColumns | `MTableColProps[]` | 否 | — | 额外列（不参与配置面板，但参与渲染） |
| showIndexColumn | `boolean` | 否 | `true` | 是否自动添加序号列 |
| indexColumnProps | `Partial<MTableColProps>` | 否 | — | 序号列自定义覆盖 |
| btnType | `'default' \| 'text' \| 'primary'` | 否 | `'default'` | 按钮类型 |
| getPopupContainer | `() => HTMLElement` | 否 | — | 弹出层容器 |
| onChange | `(cols) => void` | 是 | — | 列变化回调 |
| locale | `Record<string, string>` | 否 | — | 国际化覆盖 |

## 国际化

### MTable 文案 key

| key | 默认值 | 说明 |
|-----|--------|------|
| `mTable.selectedItems` | `已选 {count} 项` | 行选择计数 |
| `mTable.cancelSelection` | `取消选择` | 取消选择按钮 |
| `mTable.summary` | `汇总` | 汇总栏首列文字 |
| `mTable.editableCell.required` | `此项为必填项` | 必填校验提示 |
| `mTable.editableCell.placeholder` | `请输入` | 默认输入框占位 |

### ColumnsSet 文案 key

| key | 默认值 | 说明 |
|-----|--------|------|
| `columnsSet.serialNumber` | `序号` | 序号列标题 |
| `columnsSet.selectAll` | `全选` | 全选按钮 |
| `columnsSet.unselectAll` | `取消全选` | 取消全选按钮 |
| `columnsSet.fieldConfig` | `字段配置` | 配置按钮文案 |
| `columnsSet.fixedLeft` | `固定在左侧` | 左固定分组标题 |
| `columnsSet.notFixed` | `不固定` | 不固定分组标题 |
| `columnsSet.fixedRight` | `固定在右侧` | 右固定分组标题 |
| `columnsSet.leftFixed` | `左固定` | 左固定操作 tooltip |
| `columnsSet.rightFixed` | `右固定` | 右固定操作 tooltip |

### 使用示例

```tsx
<MTable
  locale={{
    'mTable.summary': 'Total',
    'mTable.selectedItems': '{count} items selected',
    'mTable.cancelSelection': 'Cancel',
  }}
  {...otherProps}
/>

<MTable.ColumnsSet
  locale={{
    'columnsSet.fieldConfig': 'Columns',
    'columnsSet.selectAll': 'Select All',
  }}
  {...otherProps}
/>
```

## 自定义样式

组件使用 styled-components 管理样式，通过 `.m-table` 类名限定作用域。使用方可通过包裹容器覆盖：

```tsx
import styled from 'styled-components';

const CustomWrapper = styled.div`
  .m-table {
    .arco-table-td {
      padding: 20px 15px;
    }
    .arco-table-tfoot .arco-table-td {
      background-color: #e6f7ff;
    }
  }
`;

<CustomWrapper>
  <MTable {...props} />
</CustomWrapper>
```

## 注意事项

- `isReadonly={true}` 时不会渲染编辑组件，生产环境只读列表建议开启以提升性能
- `columns` 传入 ColumnsSet 时需要用 `useMemo` 包裹，避免死循环
- `summaryData` 的 key 应与列的 `dataIndex` 对应
- 排序为完全受控模式，组件不会自动排序数据，需要在 `onSearch` 中请求后端排序
- ColumnsSet 的 `version` 变更会使旧缓存失效，适用于列定义发生结构性变化时
```
