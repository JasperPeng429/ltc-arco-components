# Mac-Arco-Components 组件库使用手册

> 基于 Arco Design 的业务组件库完整使用指南
> Version：v1.0.0

---

## 📦 安装与配置

### 1. 安装组件库

#### 方式一：指定 registry 安装

```bash
npm install @mac-arco-components/core --registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

#### 方式二：配置 .npmrc（推荐）

在项目根目录创建或编辑 `.npmrc` 文件：

```
@mac-arco-components:registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

然后执行：

```bash
npm install @mac-arco-components/core
# 或
yarn add @mac-arco-components/core
```

### 2. 安装前置依赖

确保项目中已安装以下依赖：

```bash
npm install @arco-design/web-react
```

依赖版本要求：

```json
{
  "@arco-design/web-react": "^2.0.0",
  "react": "^17.0.0 || ^18.0.0",
  "react-dom": "^17.0.0 || ^18.0.0"
}
```

### 3. 引入组件

#### 全量引入

```tsx
import {
  MTable,
  MSelect,
  MFormItem,
  MEditorCore,
} from '@mac-arco-components/core';
```

#### 按需引入（自动 Tree Shaking）

```tsx
// 只会打包用到的组件
import { MTable } from '@mac-arco-components/core';
```

#### TypeScript 类型导入

```tsx
import type {
  MTableProps,
  MSelectProps,
  MFormItemProps,
  MEditorCoreProps,
} from '@mac-arco-components/core';
```

---

## 📚 组件详细使用

### MSelect - 增强版 Select

增强版 Select 组件，支持 `fieldNames` 自定义字段映射，对齐 AntD API。

#### 基础用法

```tsx
import { MSelect } from '@mac-arco-components/core';

// 标准用法
<MSelect
  options={[
    { value: '1', label: '选项1' },
    { value: '2', label: '选项2' },
  ]}
  onChange={(value) => console.log(value)} // '1'
/>;
```

#### 自定义字段映射

当后端返回的数据字段不是 `value/label` 时：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={(value) => console.log(value)} // '1'
/>
```

#### labelInValue 模式

返回完整对象而非单值：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三', email: 'zhang@example.com' },
    { id: '2', name: '李四', email: 'li@example.com' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  labelInValue
  onChange={(value) => console.log(value)}
  // { id: '1', name: '张三' }
/>
```

#### 完整示例

```tsx
function UserSelect() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <MSelect
      style={{ width: 300 }}
      placeholder="请选择用户"
      options={[
        { userId: '001', userName: '张三', dept: '技术部' },
        { userId: '002', userName: '李四', dept: '产品部' },
      ]}
      fieldNames={{ value: 'userId', label: 'userName' }}
      labelInValue
      onChange={setSelectedUser}
      allowClear
    />
  );
}
```

#### Props API

| 属性         | 类型                               | 默认值  | 说明                      |
| ------------ | ---------------------------------- | ------- | ------------------------- |
| options      | `Record<string, any>[]`            | `[]`    | 选项数据列表              |
| fieldNames   | `{ value: string; label: string }` | -       | 自定义字段映射            |
| value        | `any`                              | -       | 当前选中值                |
| onChange     | `(value: any) => void`             | -       | 值变化回调                |
| labelInValue | `boolean`                          | `false` | 是否返回完整对象          |
| mode         | `'multiple' \| 'tags'`             | -       | 多选/标签模式             |
| ...rest      | -                                  | -       | 继承 Arco Select 所有属性 |

---

### MRemoteSelect - 远程搜索 Select

远程搜索 Select 组件，内部管理 options 查询逻辑（防抖搜索、分页、缓存）。

#### 基础远程搜索

```tsx
import { MRemoteSelect } from '@mac-arco-components/core';
import axios from 'axios';

function UserSelect() {
  return (
    <MRemoteSelect
      request={async ({ keyword, page, pageSize }) => {
        const res = await axios.get('/api/users', {
          params: { name: keyword, page, pageSize },
        });
        return res.data.data; // 返回 options 数组
      }}
      fieldNames={{ value: 'id', label: 'name' }}
      placeholder="搜索用户"
    />
  );
}
```

#### 分页加载

滚动到底部自动加载下一页：

```tsx
<MRemoteSelect
  request={async ({ keyword, page, pageSize }) => {
    const res = await axios.get('/api/users', {
      params: { name: keyword, page, pageSize },
    });
    return res.data.data;
  }}
  pagination={{ pageSize: 20 }}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

#### 自定义显示文本

```tsx
<MRemoteSelect
  request={fetchUsers}
  fieldNames={{ value: 'id', label: 'name' }}
  renderLabel={(item) => (
    <div>
      <div>{item.name}</div>
      <div style={{ fontSize: 12, color: '#999' }}>{item.email}</div>
    </div>
  )}
/>
```

#### 本地过滤模式

一次加载全部数据，本地过滤：

```tsx
<MRemoteSelect
  request={async () => {
    const res = await axios.get('/api/departments');
    return res.data.data;
  }}
  remoteSearch={false} // 关闭远程搜索
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

#### 带缓存

相同 cacheKey 不会重复请求：

```tsx
<MRemoteSelect
  request={fetchUsers}
  cacheKey="user-select-cache"
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

#### Props API

| 属性         | 类型                                                                                              | 默认值   | 说明                  |
| ------------ | ------------------------------------------------------------------------------------------------- | -------- | --------------------- |
| request      | `(params: { keyword: string; page: number; pageSize: number }) => Promise<Record<string, any>[]>` | **必填** | 远程请求方法          |
| fieldNames   | `{ value: string; label: string }`                                                                | -        | 自定义字段映射        |
| remoteSearch | `boolean`                                                                                         | `true`   | 是否开启远程搜索      |
| pagination   | `boolean \| PaginationConfig`                                                                     | `false`  | 分页配置              |
| cacheKey     | `string`                                                                                          | -        | 请求缓存 key          |
| debounceWait | `number`                                                                                          | `500`    | 搜索防抖时间（ms）    |
| renderLabel  | `(item: Record<string, any>) => ReactNode`                                                        | -        | 自定义选项渲染        |
| ...rest      | -                                                                                                 | -        | 继承 MSelect 所有属性 |

**PaginationConfig**

| 属性        | 类型     | 默认值       | 说明           |
| ----------- | -------- | ------------ | -------------- |
| pageSize    | `number` | `50`         | 每页条数       |
| initialPage | `number` | `1`          | 初始页码       |
| pageKey     | `string` | `'page'`     | 页码参数名     |
| pageSizeKey | `string` | `'pageSize'` | 每页条数参数名 |

---

### MFormItem - 增强版 FormItem

支持编辑/只读一体化切换，智能格式化显示。

#### 基础用法

```tsx
import { MFormItem } from '@mac-arco-components/core';
import { Form, Input } from '@arco-design/web-react';

function UserForm() {
  const [editing, setEditing] = useState(true);

  return (
    <Form>
      <MFormItem label="用户名" field="name" editing={editing}>
        <Input placeholder="请输入用户名" />
      </MFormItem>

      <MFormItem label="年龄" field="age" editing={editing}>
        <InputNumber />
      </MFormItem>
    </Form>
  );
}
```

#### 枚举映射

```tsx
const statusEnum = {
  1: '启用',
  2: '禁用',
  3: '待审核',
};

<MFormItem label="状态" field="status" editing={editing} valueEnum={statusEnum}>
  <Select
    options={[
      { label: '启用', value: 1 },
      { label: '禁用', value: 2 },
      { label: '待审核', value: 3 },
    ]}
  />
</MFormItem>;
```

只读态自动显示 "启用" / "禁用" / "待审核"。

#### 自定义只读渲染

```tsx
<MFormItem
  label="头像"
  field="avatar"
  editing={editing}
  renderItem={(value) => (
    <img src={value} alt="avatar" style={{ width: 60, height: 60 }} />
  )}
>
  <Upload />
</MFormItem>
```

#### 显示不同字段

编辑时填写 `userId`，只读时显示 `userName`：

```tsx
<MFormItem
  label="负责人"
  field="userId"
  editing={editing}
  readonlyField="userName"
>
  <Select options={userList} />
</MFormItem>
```

#### 智能格式化规则

只读态默认自动格式化：

| 数据类型   | 输入                         | 格式化输出            |
| ---------- | ---------------------------- | --------------------- |
| 空值       | `null`, `undefined`, `""`    | `--`（灰色）          |
| 枚举       | `1` + `valueEnum={1:'启用'}` | `启用`                |
| 数字       | `1234567`                    | `1,234,567`（千分位） |
| 数组       | `[1, 2, 3]`                  | `1,2,3`               |
| 日期字符串 | `2024-01-01T12:00:00.000Z`   | `2024-01-01 12:00:00` |

支持的日期格式：

- ISO 8601：`2024-01-01T12:00:00.000Z`
- 空格分隔：`2024-01-01 12:00:00`
- 纯日期：`2024-01-01`

#### 前后缀装饰

```tsx
<MFormItem
  label="金额"
  field="amount"
  editing={editing}
  readonly={{
    prefix: '¥',
    suffix: '元',
  }}
>
  <InputNumber />
</MFormItem>
```

只读显示：`¥ 1,234,567 元`

#### 完整示例：详情页/编辑页一体化

```tsx
function UserDetail({ userId }) {
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    // 加载用户数据
    fetchUserData(userId).then(data => {
      form.setFieldsValue(data);
    });
  }, [userId]);

  return (
    <div>
      <Button onClick={() => setEditing(!editing)}>
        {editing ? '取消' : '编辑'}
      </Button>

      <Form form={form}>
        <MFormItem label="姓名" field="name" editing={editing}>
          <Input />
        </MFormItem>

        <MFormItem
          label="状态"
          field="status"
          editing={editing}
          valueEnum={{ 1: '正常', 2: '禁用' }}
        >
          <Select options={[...]} />
        </MFormItem>

        <MFormItem
          label="注册时间"
          field="createdAt"
          editing={false}  // 永久只读
        >
          {null}
        </MFormItem>
      </Form>

      {editing && (
        <Button type="primary" onClick={() => form.submit()}>
          保存
        </Button>
      )}
    </div>
  );
}
```

#### Props API

| 属性          | 类型                                                     | 默认值 | 说明                        |
| ------------- | -------------------------------------------------------- | ------ | --------------------------- |
| editing       | `boolean`                                                | `true` | 是否编辑态                  |
| valueEnum     | `Record<string \| number, string>`                       | -      | 枚举映射表                  |
| renderItem    | `(value: any, values: Record<string, any>) => ReactNode` | -      | 自定义只读渲染              |
| readonlyField | `string`                                                 | -      | 只读时显示的字段名          |
| readonly      | `ReadOnlyConfig`                                         | -      | 只读态额外配置              |
| ...rest       | -                                                        | -      | 继承 Arco FormItem 所有属性 |

**ReadOnlyConfig**

| 属性        | 类型                  | 默认值  | 说明                           |
| ----------- | --------------------- | ------- | ------------------------------ |
| targetName  | `string`              | -       | 对象类型的目标字段名           |
| prefix      | `string \| ReactNode` | -       | 前缀                           |
| suffix      | `string \| ReactNode` | -       | 后缀                           |
| isFakeField | `boolean`             | `false` | 是否为假字段（不进行空值判断） |

**智能格式化规则（只读态）**

| 数据类型   | 输入                         | 格式化输出            |
| ---------- | ---------------------------- | --------------------- |
| 空值       | `null`, `undefined`, `""`    | `--`（灰色）          |
| 枚举       | `1` + `valueEnum={1:'启用'}` | `启用`                |
| 数字       | `1234567`                    | `1,234,567`（千分位） |
| 数组       | `[1, 2, 3]`                  | `1,2,3`               |
| 日期字符串 | `2024-01-01T12:00:00.000Z`   | `2024-01-01 12:00:00` |

---

### MTable - 可编辑表格

功能丰富的表格组件，支持行内编辑、汇总栏、列配置、行选择等。

#### 基础用法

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
        console.log('分页:', pageParams);
        console.log('排序:', sortParams);
      }}
    />
  );
}
```

#### 行内编辑

```tsx
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    editable: true,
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
];

<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={false} // 开启编辑
  onSave={(row) => {
    console.log('保存行:', row);
    // 调用 API 保存
  }}
/>;
```

#### 汇总栏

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
  summaryData={summaryData}
  scroll={{ y: 400 }} // 汇总栏固定在顶部
/>;
```

#### 行选择工具栏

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

完全自定义行选择展示：
```tsx
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
  rowSelection={{
    type: 'checkbox',
    onChange: (keys, rows) => {
      setSelectedKeys(keys);
      setSelectedRows(rows);
    },
  }}
  showDefaultRowSelection={false} // 隐藏默认区域
/>

{/* 自定义位置展示选中状态 */}
{selectedKeys.length > 0 && (
  <YourCustomSelectionBar
    count={selectedKeys.length}
    onClear={() => setSelectedKeys([])}
  />
)}
```

#### 列配置面板

支持列的显隐、拖拽排序、固定，配置持久化到 localStorage：

```tsx
import { MTable } from '@mac-arco-components/core';
const { ColumnsSet } = MTable;

function App() {
  const [currentColumns, setCurrentColumns] = useState([]);

  const originColumns = useMemo(
    () => [
      { title: '姓名', dataIndex: 'name', width: 120 },
      { title: '年龄', dataIndex: 'age', width: 100 },
      { title: '地址', dataIndex: 'address', width: 200 },
      { title: '备注', dataIndex: 'remark', hideDefault: true }, // 默认隐藏
    ],
    [],
  );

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

#### 渲染方法详解

##### 1. render - 自定义列内容渲染

只读态下自定义单元格内容：

```tsx
const columns = [
  {
    title: '头像',
    dataIndex: 'avatar',
    render: (avatar, record) => (
      <Avatar size={40}>
        <img src={avatar} alt={record.name} />
      </Avatar>
    ),
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (status) => (
      <Badge
        status={status === 1 ? 'success' : 'error'}
        text={status === 1 ? '在线' : '离线'}
      />
    ),
  },
  {
    title: '操作',
    dataIndex: 'actions',
    render: (_, record) => (
      <Space>
        <Button type="text" onClick={() => handleEdit(record)}>
          编辑
        </Button>
        <Button
          type="text"
          status="danger"
          onClick={() => handleDelete(record)}
        >
          删除
        </Button>
      </Space>
    ),
  },
];
```

##### 2. editFormItem - 自定义编辑态组件

编辑态下自定义表单控件：

```tsx
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    editable: true,
    editRequired: true,
    // 默认使用 Input，无需自定义
  },
  {
    title: '状态',
    dataIndex: 'status',
    editable: true,
    editFormItem: (value, record, onChange) => (
      <Select
        value={value}
        options={[
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ]}
        onChange={onChange}
      />
    ),
  },
  {
    title: '日期',
    dataIndex: 'date',
    editable: true,
    editFormItem: (value, record, onChange) => (
      <DatePicker value={value} onChange={onChange} />
    ),
  },
  {
    title: '用户',
    dataIndex: 'userId',
    editable: true,
    editFormItem: (value, record, onChange) => (
      <MRemoteSelect
        value={value}
        request={fetchUsers}
        fieldNames={{ value: 'id', label: 'name' }}
        onChange={onChange}
      />
    ),
  },
];
```

##### 3. summaryRender - 自定义汇总栏渲染

汇总行单元格自定义：

```tsx
const columns = [
  {
    title: '商品名称',
    dataIndex: 'name',
    summaryRender: () => <strong>合计</strong>,
  },
  {
    title: '数量',
    dataIndex: 'quantity',
    summaryRender: (val) => <strong>{val}</strong>,
  },
  {
    title: '金额',
    dataIndex: 'amount',
    summaryRender: (val) => (
      <span style={{ color: 'red', fontSize: 16 }}>
        ¥ {val.toLocaleString()}
      </span>
    ),
  },
  {
    title: '平均单价',
    dataIndex: 'avgPrice',
    summaryRender: (val, summaryRecord) => {
      // summaryRecord 是整个汇总数据对象
      const avg = summaryRecord.amount / summaryRecord.quantity;
      return `¥ ${avg.toFixed(2)}`;
    },
  },
];

const summaryData = {
  name: '合计',
  quantity: 150,
  amount: 45000,
};

<MTable
  dataSource={dataSource}
  columns={columns}
  summaryData={summaryData}
  isReadonly={true}
/>;
```

##### 4. rowSelectActionRender - 自定义行选择工具栏

选中行后在表格上方显示的操作按钮：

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
    <Space>
      <Button
        type="text"
        onClick={() => {
          console.log('选中的 keys:', selectedRowKeys);
          console.log('选中的数据:', selectedRows);
          handleBatchDelete(selectedRowKeys);
        }}
      >
        批量删除
      </Button>
      <Button type="text" onClick={() => handleBatchExport(selectedRows)}>
        批量导出
      </Button>
      <Button type="text" onClick={() => handleBatchUpdate(selectedRows)}>
        批量修改状态
      </Button>
    </Space>
  )}
/>
```

##### 5. editableFn - 动态控制单元格可编辑

根据数据动态控制某个单元格是否可编辑：

```tsx
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    editable: true,
    // 所有行都可编辑
  },
  {
    title: '状态',
    dataIndex: 'status',
    editable: true,
    editableFn: (record) => {
      // 只有管理员可以编辑状态
      return record.role === 'admin';
    },
  },
  {
    title: '金额',
    dataIndex: 'amount',
    editable: true,
    editableFn: (record) => {
      // 已审核的记录不可编辑
      return record.auditStatus !== 'approved';
    },
  },
];
```

#### 工具渲染方法

MTable 提供了一组工具方法，用于快速渲染常见的表格数据格式。

##### 1. renderLimitTextData - 渲染省略文本

单行或两行超长文本省略，hover 显示完整内容：

```tsx
import { MTable, renderLimitTextData } from '@mac-arco-components/core';

const columns = [
  {
    title: '商品名称',
    dataIndex: 'name',
    render: (value) =>
      renderLimitTextData({
        value,
        oneLine: true, // 单行显示
        fontBold: true, // 加粗
      }),
  },
  {
    title: '描述',
    dataIndex: 'description',
    render: (value) =>
      renderLimitTextData({
        value,
        oneLine: false, // 两行显示（默认）
      }),
  },
];
```

**参数：**

- `value: string` - 文本内容
- `oneLine?: boolean` - 是否单行显示，默认 `false`（两行）
- `fontBold?: boolean` - 是否加粗，默认 `false`
- `getPopupContainer?: () => HTMLElement` - Tooltip 容器

---

##### 2. renderAggregationTextData - 渲染聚合文本

主值 + 副值的垂直布局：

```tsx
import { renderAggregationTextData } from '@mac-arco-components/core';

const columns = [
  {
    title: '用户信息',
    dataIndex: 'user',
    render: (_, record) =>
      renderAggregationTextData({
        mainValue: record.userName,
        subText: 'ID',
        subValue: record.userId,
      }),
  },
  {
    title: '商品',
    dataIndex: 'product',
    render: (_, record) =>
      renderAggregationTextData({
        mainValue: record.productName,
        subText: 'SKU',
        subValue: record.productSku,
      }),
  },
];
```

**参数：**

- `mainValue: string` - 主值（粗体显示）
- `subText: string` - 副值前缀
- `subValue: string` - 副值内容

**效果：**

```
张三
ID: 10001
```

---

##### 3. renderFullTextData - 渲染富文本

HTML 富文本内容，移除标签后显示纯文本，hover 显示完整 HTML：

```tsx
import { renderFullTextData } from '@mac-arco-components/core';

const columns = [
  {
    title: '备注',
    dataIndex: 'notes',
    render: (value) => renderFullTextData({ value }),
  },
  {
    title: '描述',
    dataIndex: 'description',
    render: (value) =>
      renderFullTextData({
        value,
        getPopupContainer: () => document.getElementById('table-container'),
      }),
  },
];
```

**参数：**

- `value: string` - HTML 富文本内容
- `getPopupContainer?: () => HTMLElement` - Tooltip 容器

**特性：**

- 自动移除 HTML 标签，保留 `<br>`
- 若只有图片无文字，显示 `(图片)`
- Hover 展示完整 HTML 渲染效果

---

##### 4. renderTagsData - 渲染标签数组

数组数据渲染为标签，超出限制数量时折叠：

```tsx
import { renderTagsData } from '@mac-arco-components/core';

const columns = [
  {
    title: '标签',
    dataIndex: 'tags',
    render: (tags) =>
      renderTagsData({
        values: tags,
        limit: 2, // 最多显示 2 个，超出显示 +N
        tagColor: 'blue',
      }),
  },
  {
    title: '技能',
    dataIndex: 'skills',
    render: (skills) =>
      renderTagsData({
        values: skills,
        limit: 3,
        tagColor: 'green',
        maxWidth: '100px', // 单个标签最大宽度
      }),
  },
];
```

**参数：**

- `values: string[]` - 标签数组
- `limit?: number` - 最多显示数量，默认 `1`
- `tagColor?: string` - 标签颜色，默认 `'blue'`
- `maxWidth?: string` - 单个标签最大宽度
- `getPopupContainer?: () => HTMLElement` - Tooltip 容器

**效果：**

```
[React] [Vue] +3
```

---

##### 5. renderStatisticData - 渲染统计数据

格式化数字数据，支持千分位、百分比、进度条等：

```tsx
import { renderStatisticData } from '@mac-arco-components/core';

const columns = [
  {
    title: '销售额',
    dataIndex: 'sales',
    render: (value) =>
      renderStatisticData({
        value,
        type: 'NUMBER', // 整数，千分位
      }),
  },
  {
    title: '单价',
    dataIndex: 'price',
    render: (value) =>
      renderStatisticData({
        value,
        type: 'FLOAT', // 浮点数，保留 2 位小数
        precision: 2,
      }),
  },
  {
    title: '涨跌幅',
    dataIndex: 'changeRate',
    render: (value) =>
      renderStatisticData({
        value,
        type: 'PERCENT', // 百分比（自动 * 100）
        showColor: true, // 正数红色，负数绿色
      }),
  },
  {
    title: '完成率',
    dataIndex: 'completion',
    render: (value) =>
      renderStatisticData({
        value,
        type: 'PROGRESS_CIRCLE', // 环形进度条
      }),
  },
];
```

**参数：**

- `value: number` - 数值
- `type?: 'NUMBER' | 'FLOAT' | 'PERCENT' | 'PROGRESS_CIRCLE'` - 数据类型
  - `NUMBER`: 整数，千分位
  - `FLOAT`: 浮点数，千分位 + 小数
  - `PERCENT`: 百分比（值会 \* 100）
  - `PROGRESS_CIRCLE`: 环形进度条
- `showColor?: boolean` - 是否显示涨跌颜色（正数红，负数绿）
- `precision?: number` - 自定义精度

**效果：**

- `NUMBER`: `1,234,567`
- `FLOAT`: `1,234.56`
- `PERCENT`: `12.34%`
- `PROGRESS_CIRCLE`: 🔵 50%

---

##### 工具方法完整示例

```tsx
import {
  MTable,
  renderLimitTextData,
  renderAggregationTextData,
  renderTagsData,
  renderStatisticData,
} from '@mac-arco-components/core';

const columns = [
  {
    title: '用户',
    dataIndex: 'user',
    render: (_, record) =>
      renderAggregationTextData({
        mainValue: record.userName,
        subText: 'ID',
        subValue: record.userId,
      }),
  },
  {
    title: '描述',
    dataIndex: 'description',
    render: (value) =>
      renderLimitTextData({
        value,
        oneLine: false,
      }),
  },
  {
    title: '标签',
    dataIndex: 'tags',
    render: (tags) =>
      renderTagsData({
        values: tags,
        limit: 2,
        tagColor: 'arcoblue',
      }),
  },
  {
    title: '销售额',
    dataIndex: 'amount',
    render: (value) =>
      renderStatisticData({
        value,
        type: 'FLOAT',
        precision: 2,
      }),
  },
];

<MTable dataSource={dataSource} columns={columns} isReadonly={true} />;
```

#### MTable Props API

| 属性               | 类型                        | 默认值                                   | 说明                     |
| ------------------ | --------------------------- | ---------------------------------------- | ------------------------ |
| dataSource         | `any[]`                     | **必填**                                 | 表格数据                 |
| isReadonly         | `boolean`                   | **必填**                                 | 只读状态                 |
| columns            | `MTableColProps[]`          | -                                        | 表格列配置               |
| summaryData        | `any`                       | -                                        | 汇总数据                 |
| pagination         | `PaginationProps`           | -                                        | 分页器配置               |
| pageFieldNames     | `PageFieldNames`            | `{ page: 'page', limit: 'limit' }`       | 分页参数字段名           |
| sortFieldNames     | `SortFieldNames`            | `{ orderBy: 'orderBy', order: 'order' }` | 排序参数字段名           |
| locale             | `Record<string, string>`    | -                                        | 国际化配置               |
| onSearch           | `(params) => void`          | -                                        | 翻页/排序事件            |
| onSave             | `(row: any) => void`        | -                                        | 行保存事件               |
| rowSelection       | `TableRowSelection`         | -                                        | 行选择配置（继承自 Arco TableProps） |
| rowSelectActionRender | `(keys, rows) => ReactNode` | -                                     | 自定义行选择操作按钮，配合 rowSelection 使用 |
| showDefaultRowSelection | `boolean`              | `true`                                   | 是否显示默认行选择区域   |
| getPopupContainer  | `() => HTMLElement`         | -                                        | 弹窗挂载容器             |
| ...rest            | -                           | -                                        | 继承 Arco Table 所有属性 |

#### MTableColProps API

| 属性          | 类型                                     | 默认值  | 说明                           |
| ------------- | ---------------------------------------- | ------- | ------------------------------ |
| editable      | `boolean`                                | `false` | 列是否可编辑                   |
| editRequired  | `boolean`                                | `false` | 是否必填                       |
| editRules     | `RulesProps[]`                           | -       | 编辑态校验规则                 |
| editableFn    | `(record) => boolean`                    | -       | 动态控制可编辑                 |
| editFormItem  | `(value, record, onChange) => ReactNode` | -       | 编辑态组件渲染                 |
| summaryRender | `(val, record) => ReactNode`             | -       | 汇总栏自定义渲染               |
| titleTips     | `ReactElement \| string`                 | -       | 标题 tooltip                   |
| hideDefault   | `boolean`                                | `false` | 是否默认隐藏                   |
| ...rest       | -                                        | -       | 继承 Arco ColumnProps 所有属性 |

#### MTable.ColumnsSet Props API

| 属性              | 类型                                  | 默认值      | 说明                  |
| ----------------- | ------------------------------------- | ----------- | --------------------- |
| storageKey        | `string`                              | **必填**    | localStorage 存储 key |
| version           | `number`                              | `1`         | 配置版本号            |
| columns           | `MTableColProps[]`                    | **必填**    | 原始列配置            |
| extraColumns      | `MTableColProps[]`                    | -           | 额外不可配置的列      |
| btnType           | `'default' \| 'text' \| 'primary'`    | `'default'` | 按钮类型              |
| onChange          | `(columns: MTableColProps[]) => void` | -           | 列配置变化回调        |
| locale            | `Record<string, string>`              | -           | 国际化配置            |
| getPopupContainer | `() => HTMLElement`                   | -           | 弹窗挂载容器          |

---

### MEditorCore - 富文本编辑器

基于 wangeditor 封装的富文本编辑器。

#### 基础用法

```tsx
import { MEditorCore } from '@mac-arco-components/core';
import { useState } from 'react';

function App() {
  const [content, setContent] = useState('');

  return (
    <MEditorCore
      value={content}
      placeholder="请输入内容..."
      onChange={(html) => setContent(html)}
    />
  );
}
```

#### 编辑/只读切换

```tsx
function App() {
  const [content, setContent] = useState('<p>已有内容</p>');
  const [readonly, setReadonly] = useState(false);

  return (
    <div>
      <button onClick={() => setReadonly(!readonly)}>
        {readonly ? '编辑' : '只读'}
      </button>
      <MEditorCore value={content} editable={!readonly} onChange={setContent} />
    </div>
  );
}
```

#### 字数限制

```tsx
<MEditorCore value={content} maxLength={500} onChange={setContent} />
```

#### 高度限制

```tsx
<MEditorCore
  value={content}
  maxHeight="400px" // 超出 400px 滚动
  onChange={setContent}
/>
```

#### 自定义工具栏

```tsx
<MEditorCore
  value={content}
  onChange={setContent}
  toolbarConfig={{
    toolbarKeys: [
      'bold',
      'italic',
      'underline',
      '|',
      'insertLink',
      'insertImage',
    ],
  }}
/>
```

#### Props API

| 属性           | 类型                                                           | 默认值           | 说明                     |
| -------------- | -------------------------------------------------------------- | ---------------- | ------------------------ |
| value          | `string`                                                       | -                | 编辑器内容 HTML          |
| onChange       | `(html: string) => void`                                       | -                | 内容变化回调             |
| onEditorChange | `(editor: IDomEditor) => void`                                 | -                | 高级版变化回调           |
| onCreated      | `(editor: IDomEditor) => void`                                 | -                | 编辑器创建完成回调       |
| editable       | `boolean`                                                      | `true`           | 是否可编辑               |
| placeholder    | `string`                                                       | -                | 占位提示                 |
| maxHeight      | `string`                                                       | -                | 最大高度（如 `'400px'`） |
| maxLength      | `number`                                                       | -                | 字数限制                 |
| toolbarConfig  | `Partial<IToolbarConfig>`                                      | -                | 工具栏配置               |
| editorConfig   | `Partial<IEditorConfig>`                                       | -                | 编辑器配置               |
| renderToolbar  | `(editor: IDomEditor) => ReactNode`                            | -                | 自定义工具栏渲染         |
| extra          | `ReactNode`                                                    | -                | 额外内容渲染             |
| extraPosition  | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | `'bottom-right'` | extra 内容位置           |
| locale         | `Partial<MEditorCoreLocale>`                                   | -                | 国际化配置               |

---

### MFloatingNav - 悬浮导航球

可拖拽、贴边吸附的悬浮快捷导航。

#### 基础用法

```tsx
import { MFloatingNav } from '@mac-arco-components/core';

const NAV_ITEMS = [
  {
    key: 'crm',
    name: 'CRM',
    logo: '/assets/crm-logo.png',
    url: 'https://crm.example.com',
  },
  {
    key: 'bpms',
    name: 'BPMS',
    logo: '/assets/bpms-logo.png',
    url: 'https://bpms.example.com',
  },
];

function App() {
  return (
    <div>
      {/* 你的页面内容 */}
      <MFloatingNav items={NAV_ITEMS} />
    </div>
  );
}
```

#### Props API

| 属性            | 类型                       | 默认值                    | 说明                       |
| --------------- | -------------------------- | ------------------------- | -------------------------- |
| items           | `NavItem[]`                | **必填**                  | 导航项列表                 |
| storageKey      | `string`                   | `'floating_nav_position'` | localStorage 存储 key      |
| defaultPosition | `{ x: number; y: number }` | 右下角                    | 初始位置                   |
| draggable       | `boolean`                  | `true`                    | 是否启用拖拽               |
| orbitRadius     | `number`                   | `80`                      | 轨道半径                   |
| mainButtonSize  | `number`                   | `64`                      | 主按钮尺寸                 |
| icon            | `ReactNode`                | `IconApps`                | 主按钮图标                 |
| satelliteSpread | `number`                   | `60`                      | 子按钮展开扇形角度（单侧） |
| dockThreshold   | `number`                   | `40`                      | 贴边阈值                   |
| dockOffset      | `number`                   | `20`                      | 贴边恢复距离               |
| dragThreshold   | `number`                   | `5`                       | 拖拽阈值                   |
| tooltipContent  | `string \| ReactNode`      | `"快捷切换应用"`          | Tooltip 文案               |
| buttonClassName | `string`                   | -                         | 自定义主按钮类名           |
| buttonStyle     | `CSSProperties`            | -                         | 自定义主按钮样式           |
| className       | `string`                   | -                         | 自定义容器类名             |
| style           | `CSSProperties`            | -                         | 自定义容器样式             |
| onItemClick     | `(item: NavItem) => void`  | -                         | 点击子按钮回调             |
| hideOnMobile    | `boolean`                  | `true`                    | 移动端是否隐藏             |

**NavItem**

| 属性 | 类型     | 默认值   | 说明          |
| ---- | -------- | -------- | ------------- |
| key  | `string` | **必填** | 唯一标识      |
| name | `string` | **必填** | 显示名称      |
| logo | `string` | **必填** | Logo 图片地址 |
| url  | `string` | **必填** | 跳转链接      |
| size | `number` | `48`     | 子按钮尺寸    |

---

## 💡 最佳实践

### 1. 表单场景

使用 `MFormItem` 实现详情页/编辑页一体化。

### 2. 列表场景

使用 `MTable` + `ColumnsSet` 实现可配置表格。

### 3. 远程搜索场景

使用 `MRemoteSelect` 简化远程搜索。

---

## 🔍 常见问题

### Q1: 如何配置私有 npm 源？

**A:** 在项目根目录创建 `.npmrc` 文件：

```
@mac-arco-components:registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

### Q2: TypeScript 类型找不到？

**A:** 确保安装了最新版本，类型声明已内置在 `dist/index.d.ts`。

### Q3: 如何本地调试组件库？

**A:**

```bash
# 在组件库目录
npm link

# 在项目目录
npm link @mac-arco-components/core
```
