# 使用示例

本文档展示如何在项目中使用 `mac-arco-components` 组件库。

## 安装和链接

### 方式 1：npm link（本地开发测试）

```bash
# 在组件库目录
cd /Users/gztd-03-01272/Desktop/tfg/mac-arco-components
npm link

# 在项目目录
cd /Users/gztd-03-01272/Desktop/tfg/tfg-frontend
npm link mac-arco-components
```

### 方式 2：发布到私有 npm 仓库

```bash
# 在组件库目录
npm publish
```

## 在项目中使用

### 1. 基础导入

```tsx
import { MSelect, MRemoteSelect } from 'mac-arco-components';
```

### 2. MSelect 使用示例

```tsx
// 替换原有的导入
// import MSelect from '@/components/MSelect';
import { MSelect } from 'mac-arco-components';

// 使用方式完全一致
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={(value) => console.log(value)}
/>
```

### 3. MRemoteSelect 使用示例（重要：API 已变更）

**旧的使用方式（不再支持）：**

```tsx
// ❌ 旧方式：组件内部发请求
<MRemoteSelect
  requestConfig={{ url: '/api/users' }}
  remoteSearch={true}
/>
```

**新的使用方式（受控模式）：**

```tsx
// ✅ 新方式：外部管理数据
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

### 4. 封装通用 Hook（推荐）

创建 `src/hooks/useRemoteOptions.ts`：

```tsx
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
```

使用：

```tsx
import { MRemoteSelect } from 'mac-arco-components';
import { useRemoteOptions } from '@/hooks/useRemoteOptions';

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

## 迁移指南

### 从项目内组件迁移到组件库

#### 步骤 1：更新导入语句

```tsx
// 旧的导入
import MSelect from '@/components/MSelect';
import MRemoteSelect from '@/components/MRemoteSelect';

// 新的导入
import { MSelect, MRemoteSelect } from 'mac-arco-components';
```

#### 步骤 2：更新 MRemoteSelect 使用方式

如果你的代码中使用了 `MRemoteSelect`，需要按照上面的示例改为受控模式。

**核心变化：**
- 移除 `requestConfig` prop
- 添加 `options` prop（外部传入数据）
- 添加 `loading` prop（外部传入加载状态）
- 添加 `onSearch` 回调（处理搜索）
- 添加 `onLoadMore` 回调（处理分页）
- 添加 `hasMore` prop（控制是否还有更多数据）

#### 步骤 3：删除项目内的旧组件（可选）

```bash
# 确认所有引用都已更新后，可以删除旧组件
rm -rf src/components/MSelect
rm -rf src/components/MRemoteSelect
```

## 常见问题

### Q1: 为什么 MRemoteSelect 改为受控模式？

**A:** 受控模式的优势：
- 组件职责单一，只负责 UI 渲染
- 灵活性高，支持任意数据源（不限于 HTTP 请求）
- 易于测试（直接传 mock 数据）
- 包体积小（不包含 axios）

### Q2: 如何处理缓存？

**A:** 使用 `useRequest` 的 `cacheKey` 参数：

```tsx
const { data, loading } = useRequest(
  fetchData,
  {
    cacheKey: 'user-list', // 开启缓存
    refreshDeps: [keyword, page],
  }
);
```

### Q3: 如何实现本地过滤模式？

**A:** 设置 `remoteSearch={false}`：

```tsx
<MRemoteSelect
  options={allUsers} // 一次性加载全部数据
  loading={loading}
  remoteSearch={false} // 关闭远程搜索，走本地过滤
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### Q4: TypeScript 类型报错怎么办？

**A:** 确保安装了类型定义：

```bash
npm install --save-dev @types/react @types/react-dom
```

如果还有问题，检查 `tsconfig.json` 中的 `moduleResolution` 是否设置为 `"node"`。

## 完整示例

查看 [MSelect README](../src/MSelect/README.md) 和 [MRemoteSelect README](../src/MRemoteSelect/README.md) 获取更多示例。
