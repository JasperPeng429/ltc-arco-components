# MRemoteSelect

远程搜索 Select 组件（受控模式），基于 MSelect 封装。组件只负责 UI 渲染和交互逻辑，不包含业务逻辑（如 HTTP 请求）。

## 特性

- ✅ 受控组件设计，数据由外部管理
- ✅ 支持远程搜索（防抖）
- ✅ 支持滚动加载更多
- ✅ 支持自定义 label 渲染
- ✅ 支持本地过滤模式
- ✅ 完全兼容 MSelect 的所有功能

## 基础用法

### 配合 useRequest 使用

```tsx
import { MRemoteSelect } from 'mac-arco-components';
import { useRequest } from 'ahooks';
import request from '@/utils/request';

function UserSelect() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);

  const { data, loading } = useRequest(
    async () => {
      const res = await request({
        url: '/api/users',
        params: { name: keyword, page, pageSize: 20 },
      });
      return res.data.data;
    },
    {
      refreshDeps: [keyword, page],
      cacheKey: 'user-list',
    },
  );

  return (
    <MRemoteSelect
      options={data || []}
      loading={loading}
      onSearch={(kw) => {
        setKeyword(kw);
        setPage(1);
      }}
      onLoadMore={() => setPage((p) => p + 1)}
      hasMore={data?.length >= 20}
      fieldNames={{ value: 'email', label: 'name' }}
      renderLabel={(item) => `${item.name} (${item.email})`}
    />
  );
}
```

### 封装自定义 Hook（推荐）

```tsx
// hooks/useRemoteOptions.ts
import { useRequest } from 'ahooks';
import { useState } from 'react';
import request from '@/utils/request';

export function useRemoteOptions(url: string, searchKey = 'name') {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [allData, setAllData] = useState([]);

  const { loading } = useRequest(
    async () => {
      const res = await request({
        url,
        params: { [searchKey]: keyword, page, pageSize: 20 },
      });
      return res.data.data;
    },
    {
      refreshDeps: [keyword, page],
      onSuccess: (data) => {
        if (page === 1) {
          setAllData(data);
        } else {
          setAllData((prev) => [...prev, ...data]);
        }
      },
    },
  );

  return {
    options: allData,
    loading,
    onSearch: (kw: string) => {
      setKeyword(kw);
      setPage(1);
    },
    onLoadMore: () => setPage((p) => p + 1),
    hasMore: allData.length >= page * 20,
  };
}

// 使用
function UserSelect() {
  const remoteProps = useRemoteOptions('/api/users', 'name');

  return (
    <MRemoteSelect
      {...remoteProps}
      fieldNames={{ value: 'email', label: 'name' }}
    />
  );
}
```

## Props

继承 `MSelectProps` 的所有属性，额外扩展：

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| options | 选项数据（外部传入） | `Record<string, any>[]` | `[]` |
| loading | 加载状态（外部传入） | `boolean` | `false` |
| onSearch | 搜索回调（输入关键字时触发） | `(keyword: string) => void` | - |
| onLoadMore | 加载更多回调（滚动到底部时触发） | `() => void` | - |
| hasMore | 是否还有更多数据 | `boolean` | `false` |
| debounceWait | 搜索防抖时间（ms） | `number` | `500` |
| renderLabel | 自定义 label 渲染 | `(item: Record<string, any>) => React.ReactNode` | - |
| remoteSearch | 是否开启远程搜索 | `boolean` | `true` |

## 设计理念

### 为什么是受控组件？

**旧方案（自管理）的问题：**
- 组件内部耦合 HTTP 请求逻辑
- 难以适配不同的数据源和请求方式
- 测试困难（需要 mock 请求）
- 包体积大（包含 axios）

**新方案（受控）的优势：**
- 组件职责单一，只负责 UI 交互
- 灵活性高，支持任意数据源
- 易于测试（直接传 mock 数据）
- 包体积小

### remoteSearch 模式

- `remoteSearch={true}`（默认）：每次输入关键字都会防抖触发 `onSearch` 回调，由外部负责搜索
- `remoteSearch={false}`：走 Arco 本地 `filterOption` 过滤，适合一次加载全部数据的场景

## 常见场景

### 场景 1：基础远程搜索

```tsx
<MRemoteSelect
  options={users}
  loading={loading}
  onSearch={handleSearch}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 场景 2：分页加载

```tsx
<MRemoteSelect
  options={users}
  loading={loading}
  onSearch={handleSearch}
  onLoadMore={handleLoadMore}
  hasMore={hasMore}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 场景 3：自定义显示文本

```tsx
<MRemoteSelect
  options={users}
  loading={loading}
  onSearch={handleSearch}
  fieldNames={{ value: 'id', label: 'name' }}
  renderLabel={(item) => (
    <div>
      <strong>{item.name}</strong>
      <span style={{ color: '#999' }}> ({item.email})</span>
    </div>
  )}
/>
```

### 场景 4：本地过滤模式

```tsx
<MRemoteSelect
  options={allUsers} // 一次性加载全部数据
  loading={loading}
  remoteSearch={false} // 关闭远程搜索，走本地过滤
  fieldNames={{ value: 'id', label: 'name' }}
/>
```
