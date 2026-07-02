# 性能优化

提升组件库使用性能的最佳实践和建议。

## MTable 性能优化

### 1. 使用 isReadonly

只读模式下不渲染编辑组件，显著提升性能：

```tsx
// ✅ 好的做法：列表页使用只读模式
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}  // 不渲染编辑组件
/>

// ❌ 不好的做法：列表页也开启编辑
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={false}  // 每个单元格都渲染编辑组件
/>
```

### 2. 分页处理大数据

避免一次性渲染太多行：

```tsx
<MTable
  dataSource={dataSource}
  columns={columns}
  isReadonly={true}
  pagination={{
    pageSize: 20,  // 每页 20 条
    total: 1000,
  }}
/>
```

### 3. 虚拟滚动

数据量超过 1000 条时使用虚拟滚动：

```tsx
<MTable
  dataSource={largeDataSource}
  columns={columns}
  isReadonly={true}
  virtualized  // 开启虚拟滚动
  scroll={{ y: 600 }}
/>
```

### 4. useMemo 缓存 columns

避免 columns 重复创建：

```tsx
// ✅ 好的做法
const columns = useMemo(() => [
  { title: '姓名', dataIndex: 'name' },
  { title: '年龄', dataIndex: 'age' },
], []);

// ❌ 不好的做法
const columns = [
  { title: '姓名', dataIndex: 'name' },
  { title: '年龄', dataIndex: 'age' },
];
```

### 5. 避免复杂的 render 函数

```tsx
// ✅ 好的做法：简单的 render
{
  title: '状态',
  dataIndex: 'status',
  render: (status) => STATUS_MAP[status],
}

// ❌ 不好的做法：复杂的嵌套组件
{
  title: '操作',
  dataIndex: 'actions',
  render: (_, record) => (
    <Dropdown
      droplist={
        <Menu>
          <MenuItem onClick={() => handleEdit(record)}>编辑</MenuItem>
          <MenuItem onClick={() => handleDelete(record)}>删除</MenuItem>
        </Menu>
      }
    >
      <Button>操作</Button>
    </Dropdown>
  ),
}
```

## MSelect / MRemoteSelect 性能优化

### 1. 使用 cacheKey

避免重复请求：

```tsx
<MRemoteSelect
  request={fetchUsers}
  cacheKey="user-select-cache"  // 缓存结果
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### 2. 调整防抖时间

根据场景调整防抖时间：

```tsx
// 搜索频繁的场景，延长防抖时间
<MRemoteSelect
  request={fetchUsers}
  debounceWait={800}  // 800ms 防抖
/>

// 搜索不频繁的场景，缩短防抖时间
<MRemoteSelect
  request={fetchUsers}
  debounceWait={300}  // 300ms 防抖
/>
```

### 3. 合理使用本地过滤

数据量小于 100 条时使用本地过滤：

```tsx
<MRemoteSelect
  request={async () => {
    const res = await fetch('/api/departments');  // 一次性加载
    return res.json();
  }}
  remoteSearch={false}  // 本地过滤
/>
```

### 4. 减小分页大小

避免一次加载太多数据：

```tsx
<MRemoteSelect
  request={fetchUsers}
  pagination={{
    pageSize: 20,  // 每页 20 条，而不是 50 条
  }}
/>
```

## MFormItem 性能优化

### 1. 避免不必要的 renderItem

```tsx
// ✅ 好的做法：使用 valueEnum
<MFormItem
  label="状态"
  field="status"
  editing={editing}
  valueEnum={{ 1: '启用', 2: '禁用' }}
>
  <Select options={[...]} />
</MFormItem>

// ❌ 不好的做法：每次都执行 renderItem
<MFormItem
  label="状态"
  field="status"
  editing={editing}
  renderItem={(value) => {
    // 复杂的计算逻辑
    const statusMap = computeStatusMap();
    return statusMap[value];
  }}
>
  <Select options={[...]} />
</MFormItem>
```

### 2. 使用 useMemo 缓存 valueEnum

```tsx
const statusEnum = useMemo(() => ({
  1: '启用',
  2: '禁用',
  3: '待审核',
}), []);

<MFormItem valueEnum={statusEnum} {...props} />
```

## MEditorCore 性能优化

### 1. 设置 maxHeight

避免内容过长导致页面卡顿：

```tsx
<MEditorCore
  value={content}
  onChange={setContent}
  maxHeight="400px"  // 超出滚动
/>
```

### 2. 懒加载编辑器

在需要时才加载编辑器：

```tsx
function LazyEditor() {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div>
      {showEditor ? (
        <MEditorCore {...props} />
      ) : (
        <Button onClick={() => setShowEditor(true)}>
          显示编辑器
        </Button>
      )}
    </div>
  );
}
```

### 3. 控制工具栏按钮数量

减少工具栏按钮可以提升渲染性能：

```tsx
<MEditorCore
  toolbarConfig={{
    toolbarKeys: ['bold', 'italic', 'insertLink'],  // 只保留必要的按钮
  }}
  {...props}
/>
```

## 通用优化建议

### 1. 使用 React.memo

包裹不经常更新的组件：

```tsx
const MemoTable = React.memo(MTable);

function MyPage() {
  return <MemoTable dataSource={dataSource} columns={columns} />;
}
```

### 2. 避免在 render 中创建对象

```tsx
// ✅ 好的做法
const pagination = useMemo(() => ({
  total: 100,
  pageSize: 20,
}), []);

<MTable pagination={pagination} {...props} />

// ❌ 不好的做法
<MTable
  pagination={{
    total: 100,
    pageSize: 20,
  }}
  {...props}
/>
```

### 3. 使用 useCallback 缓存回调

```tsx
const handleSearch = useCallback(({ pageParams, sortParams }) => {
  console.log(pageParams, sortParams);
}, []);

<MTable onSearch={handleSearch} {...props} />
```

### 4. 懒加载组件

按需加载大型组件：

```tsx
const MEditorCore = lazy(() => import('@mac-arco-components/core').then(m => ({ default: m.MEditorCore })));

function MyPage() {
  return (
    <Suspense fallback={<Spin />}>
      <MEditorCore {...props} />
    </Suspense>
  );
}
```

### 5. 控制重渲染

使用 React DevTools Profiler 分析性能瓶颈：

1. 打开 React DevTools
2. 切换到 Profiler 标签
3. 点击录制按钮
4. 操作页面
5. 停止录制，查看性能数据

## 性能监控

### 1. 使用 Performance API

```tsx
useEffect(() => {
  const start = performance.now();

  return () => {
    const end = performance.now();
    console.log(`组件渲染耗时: ${end - start}ms`);
  };
}, []);
```

### 2. 使用 React Profiler

```tsx
<Profiler
  id="MTable"
  onRender={(id, phase, actualDuration) => {
    console.log(`${id} ${phase} 耗时: ${actualDuration}ms`);
  }}
>
  <MTable {...props} />
</Profiler>
```

## 性能检查清单

### 表格性能

- [ ] 使用 `isReadonly={true}` （列表页）
- [ ] 启用分页，每页不超过 50 条
- [ ] 大数据量使用虚拟滚动
- [ ] columns 用 useMemo 缓存
- [ ] render 函数保持简单
- [ ] 避免在 render 中创建组件

### 选择器性能

- [ ] 使用 cacheKey 缓存请求
- [ ] 合理设置防抖时间
- [ ] 数据量小用本地过滤
- [ ] 控制分页大小

### 表单性能

- [ ] valueEnum 用 useMemo 缓存
- [ ] 避免复杂的 renderItem
- [ ] 只读态不渲染编辑组件

### 编辑器性能

- [ ] 设置 maxHeight
- [ ] 懒加载编辑器
- [ ] 减少工具栏按钮数量

## 性能优化工具

推荐使用以下工具分析性能：

- **React DevTools Profiler** - 分析组件渲染性能
- **Chrome Performance** - 分析页面整体性能
- **webpack-bundle-analyzer** - 分析打包体积
- **why-did-you-render** - 检测不必要的重渲染

## 常见性能问题

### Q: 表格渲染很慢？

A: 检查以下几点：
1. 是否使用了 `isReadonly={true}`
2. 数据量是否过大，是否启用分页
3. render 函数是否过于复杂
4. columns 是否用 useMemo 缓存

### Q: 远程搜索输入卡顿？

A: 检查以下几点：
1. 是否设置了合适的 debounceWait
2. 请求是否过于频繁
3. 是否可以使用本地过滤

### Q: 编辑器输入卡顿？

A: 检查以下几点：
1. 内容是否过长，是否设置 maxHeight
2. 是否启用了过多的工具栏按钮
3. 是否在 onChange 中执行了耗时操作
