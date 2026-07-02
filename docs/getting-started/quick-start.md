# 快速上手

## 5 分钟入门

通过几个简单的例子快速了解组件库的基本用法。

## 1. 表单选择器

### 基础 Select

```tsx
import { MSelect } from '@mac-arco-components/core';

function MyForm() {
  return (
    <MSelect
      options={[
        { value: '1', label: '选项1' },
        { value: '2', label: '选项2' },
      ]}
      onChange={(value) => console.log(value)}
    />
  );
}
```

### 字段映射

后端返回的数据字段不是 `value/label`？使用 `fieldNames`：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 远程搜索

```tsx
import { MRemoteSelect } from '@mac-arco-components/core';

<MRemoteSelect
  request={async ({ keyword, page, pageSize }) => {
    const res = await fetch(`/api/users?name=${keyword}&page=${page}`);
    return res.json();
  }}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

## 2. 表格展示

### 基础表格

```tsx
import { MTable } from '@mac-arco-components/core';

const columns = [
  { title: '姓名', dataIndex: 'name', width: 120 },
  { title: '年龄', dataIndex: 'age', width: 100 },
];

const dataSource = [
  { key: '1', name: '张三', age: 28 },
  { key: '2', name: '李四', age: 32 },
];

<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
/>
```

### 可编辑表格

```tsx
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    editable: true,
    editRequired: true,
  },
  {
    title: '年龄',
    dataIndex: 'age',
    editable: true,
  },
];

<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={false}
  onSave={(row) => {
    console.log('保存:', row);
    // 调用 API 保存数据
  }}
/>
```

## 3. 表单项

### 编辑/只读一体化

```tsx
import { MFormItem } from '@mac-arco-components/core';
import { Form, Input } from '@arco-design/web-react';

function UserDetail() {
  const [editing, setEditing] = useState(false);

  return (
    <Form>
      <MFormItem label="姓名" field="name" editing={editing}>
        <Input />
      </MFormItem>

      <MFormItem
        label="状态"
        field="status"
        editing={editing}
        valueEnum={{ 1: '启用', 2: '禁用' }}
      >
        <Select options={[...]} />
      </MFormItem>
    </Form>
  );
}
```

## 4. 富文本编辑器

```tsx
import { MEditorCore } from '@mac-arco-components/core';

function ArticleEditor() {
  const [content, setContent] = useState('');

  return (
    <MEditorCore
      value={content}
      onChange={setContent}
      placeholder="请输入内容..."
      maxLength={5000}
    />
  );
}
```

## 常用组合

### 搜索表单 + 表格

```tsx
function UserList() {
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async ({ pageParams, sortParams }) => {
    setLoading(true);
    const res = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify({ ...pageParams, ...sortParams }),
    });
    const data = await res.json();
    setDataSource(data.list);
    setLoading(false);
  };

  return (
    <div>
      {/* 搜索表单 */}
      <Form onSubmit={handleSearch}>
        <Form.Item label="姓名">
          <Input />
        </Form.Item>
        <Form.Item label="部门">
          <MRemoteSelect
            request={fetchDepartments}
            fieldNames={{ value: 'id', label: 'name' }}
          />
        </Form.Item>
        <Button type="primary" htmlType="submit">搜索</Button>
      </Form>

      {/* 数据表格 */}
      <MTable
        dataSource={dataSource}
        columns={columns}
        isReadonly={true}
        loading={loading}
        pagination={{ total: 100, current: 1, pageSize: 10 }}
        onSearch={handleSearch}
      />
    </div>
  );
}
```

## 下一步

- 查看 [MTable 详细文档](../components/MTable.md) 了解更多表格功能
- 查看 [MSelect 详细文档](../components/MSelect.md) 了解选择器的高级用法
- 查看 [常见问题](../faq.md) 解决使用中的疑惑
