# MRemoteSelect

远程搜索 Select 组件，基于 MSelect 封装。组件内部管理 options 查询逻辑（防抖搜索、分页、缓存），请求方法由外部注入。

## 特性

- ✅ 内置查询逻辑，使用极简
- ✅ request 方法外部注入，不耦合任何 HTTP 工具
- ✅ 支持远程搜索（防抖）
- ✅ 支持滚动分页加载
- ✅ 支持 useRequest cacheKey 缓存
- ✅ 支持自定义 label 渲染
- ✅ 支持本地过滤模式
- ✅ 完全兼容 MSelect 的所有功能

## 基础用法

```tsx
import MRemoteSelect from 'mac-arco-components/MRemoteSelect';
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
    />
  );
}
```

## Props

继承 `MSelectProps` 的所有属性，额外扩展：

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| request | 远程请求方法，返回 options 数组 | `(params: { keyword: string; page: number; pageSize: number }) => Promise<Record<string, any>[]>` | **必填** |
| remoteSearch | 是否开启远程搜索 | `boolean` | `true` |
| pagination | 分页配置，传 true 使用默认配置 | `boolean \| PaginationConfig` | `false` |
| cacheKey | useRequest 缓存 key | `string` | - |
| debounceWait | 搜索防抖时间（ms） | `number` | `500` |
| renderLabel | 自定义 label 渲染 | `(item: Record<string, any>) => React.ReactNode` | - |

### PaginationConfig

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| pageSize | 每页条数 | `number` | `50` |
| initialPage | 初始页码 | `number` | `1` |
| pageSizeKey | 每页条数参数名 | `string` | `'pageSize'` |
| pageKey | 页码参数名 | `string` | `'page'` |

## 常见场景

### 场景 1：基础远程搜索

```tsx
<MRemoteSelect
  request={async ({ keyword }) => {
    const res = await request.get('/api/users', { params: { name: keyword } });
    return res.data.data;
  }}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 场景 2：分页加载

```tsx
<MRemoteSelect
  request={async ({ keyword, page, pageSize }) => {
    const res = await request.get('/api/users', {
      params: { name: keyword, page, pageSize },
    });
    return res.data.data;
  }}
  pagination={{ pageSize: 20 }}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 场景 3：自定义显示文本

```tsx
<MRemoteSelect
  request={async ({ keyword }) => {
    const res = await request.get('/api/users', { params: { name: keyword } });
    return res.data.data;
  }}
  fieldNames={{ value: 'id', label: 'name' }}
  renderLabel={(item) => `${item.name} (${item.email})`}
/>
```

### 场景 4：本地过滤模式（一次加载全部数据）

```tsx
<MRemoteSelect
  request={async () => {
    const res = await request.get('/api/departments');
    return res.data.data;
  }}
  remoteSearch={false}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 场景 5：带缓存

```tsx
<MRemoteSelect
  request={async ({ keyword }) => {
    const res = await request.get('/api/users', { params: { name: keyword } });
    return res.data.data;
  }}
  cacheKey="user-select-cache"
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

## 内部行为说明

- **首次加载**：下拉框展开时自动发起请求（keyword 为空）
- **远程搜索**：输入关键字后防抖触发请求，重置分页
- **关闭恢复**：remoteSearch 模式下，关闭下拉框时自动清空搜索词并恢复全量数据
- **滚动分页**：滚动到距底部 50px 内自动加载下一页
- **缓存**：基于 ahooks useRequest 的 cacheKey，相同 key 不会重复请求
