# MRemoteSelect - 远程搜索 Select

远程搜索 Select 组件，内部管理 options 查询逻辑（防抖搜索、分页、缓存）。

## 特性

- ✅ **远程搜索**：内置防抖搜索，500ms 延迟
- ✅ **分页加载**：滚动到底部自动加载下一页
- ✅ **请求缓存**：相同 cacheKey 避免重复请求
- ✅ **本地过滤**：支持一次加载全部数据，本地过滤
- ✅ **自定义渲染**：支持自定义选项显示内容
- ✅ **完全继承**：继承 MSelect 所有功能

## 基础远程搜索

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

## 分页加载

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

## 自定义显示文本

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

## 本地过滤模式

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

## 带缓存

相同 cacheKey 不会重复请求：

```tsx
<MRemoteSelect
  request={fetchUsers}
  cacheKey="user-select-cache"
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

## 完整示例

```tsx
function DepartmentUserSelect() {
  const [department, setDepartment] = useState(null);

  return (
    <div>
      {/* 部门选择 */}
      <MRemoteSelect
        request={async () => {
          const res = await fetch('/api/departments');
          return res.json();
        }}
        remoteSearch={false}
        fieldNames={{ value: 'id', label: 'name' }}
        onChange={setDepartment}
        placeholder="选择部门"
        cacheKey="departments"
      />

      {/* 用户搜索 */}
      <MRemoteSelect
        request={async ({ keyword, page, pageSize }) => {
          const res = await fetch(
            `/api/users?keyword=${keyword}&deptId=${department}&page=${page}&pageSize=${pageSize}`
          );
          return res.json();
        }}
        pagination={{ pageSize: 20 }}
        fieldNames={{ value: 'userId', label: 'userName' }}
        renderLabel={(user) => (
          <div>
            <strong>{user.userName}</strong>
            <span style={{ marginLeft: 8, color: '#999' }}>{user.email}</span>
          </div>
        )}
        disabled={!department}
        placeholder="搜索用户"
      />
    </div>
  );
}
```

## Props API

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

### PaginationConfig

| 属性        | 类型     | 默认值       | 说明           |
| ----------- | -------- | ------------ | -------------- |
| pageSize    | `number` | `50`         | 每页条数       |
| initialPage | `number` | `1`          | 初始页码       |
| pageKey     | `string` | `'page'`     | 页码参数名     |
| pageSizeKey | `string` | `'pageSize'` | 每页条数参数名 |

## 使用场景

### 1. 用户搜索

```tsx
<MRemoteSelect
  request={async ({ keyword }) => {
    const res = await fetch(`/api/users/search?q=${keyword}`);
    return res.json();
  }}
  fieldNames={{ value: 'id', label: 'name' }}
  placeholder="搜索用户"
/>
```

### 2. 大数据量分页

```tsx
<MRemoteSelect
  request={async ({ keyword, page, pageSize }) => {
    const res = await fetch(
      `/api/products?q=${keyword}&page=${page}&size=${pageSize}`
    );
    return res.json();
  }}
  pagination={{ pageSize: 50 }}
  fieldNames={{ value: 'productId', label: 'productName' }}
/>
```

### 3. 部门树展开

```tsx
<MRemoteSelect
  request={async () => {
    const res = await fetch('/api/departments/tree');
    return res.json();
  }}
  remoteSearch={false}
  fieldNames={{ value: 'id', label: 'name' }}
  renderLabel={(dept) => (
    <div style={{ paddingLeft: dept.level * 16 }}>
      {dept.name}
    </div>
  )}
/>
```

## 工作原理

1. **防抖搜索**：用户输入后 500ms 没有新输入才触发请求
2. **分页加载**：滚动到底部自动加载下一页，数据累加
3. **缓存机制**：相同 cacheKey 的请求结果会被缓存
4. **本地过滤**：`remoteSearch={false}` 时，一次加载全部，本地过滤

## 注意事项

- `request` 必须返回数组，不要返回包含分页信息的对象
- 分页模式下，每次请求返回的数据会累加到下拉列表
- 缓存只在组件挂载期间有效，卸载后清空
- `debounceWait` 设置为 `0` 可以取消防抖

## 相关组件

- [MSelect](MSelect.md) - 基础 Select 组件
