# 常见问题

## 安装和配置

### Q: npm install 失败？

**A:** 检查以下几点：

1. 是否配置了正确的 registry：
```bash
# 查看当前 registry
npm config get @mac-arco-components:registry

# 设置 registry
npm config set @mac-arco-components:registry http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

2. 是否有网络权限访问私有源

3. 尝试清除缓存后重新安装：
```bash
npm cache clean --force
npm install
```

### Q: TypeScript 类型找不到？

**A:** 组件库已内置类型定义，如果仍然找不到：

1. 检查 `tsconfig.json` 配置：
```json
{
  "compilerOptions": {
    "moduleResolution": "node",
    "esModuleInterop": true,
    "skipLibCheck": false
  }
}
```

2. 尝试重启 TypeScript 服务（VSCode: Cmd+Shift+P → Restart TS Server）

3. 检查是否正确导入类型：
```tsx
import type { MTableProps } from '@mac-arco-components/core';
```

### Q: 样式没有生效？

**A:** 确保已引入 Arco Design 样式：

```tsx
import '@arco-design/web-react/dist/css/arco.css';
```

## MTable 使用问题

### Q: 表格编辑不生效？

**A:** 检查以下几点：

1. 是否设置了 `isReadonly={false}`
2. 列配置是否添加了 `editable: true`
3. 是否提供了 `onSave` 回调
4. 检查 `editableFn` 是否返回 true

```tsx
<MTable
  dataSource={dataSource}
  columns={[
    {
      title: '姓名',
      dataIndex: 'name',
      editable: true,  // 必须设置
    },
  ]}
  isReadonly={false}  // 必须为 false
  onSave={(row) => console.log(row)}  // 必须提供
/>
```

### Q: 汇总栏不显示？

**A:** 检查以下几点：

1. 是否传入了 `summaryData`
2. `summaryData` 的 key 是否与 `columns` 的 `dataIndex` 对应
3. 如果有滚动，需要设置 `scroll.y`

```tsx
<MTable
  dataSource={dataSource}
  columns={columns}
  summaryData={{
    name: '合计',
    amount: 1000,
  }}
  scroll={{ y: 400 }}  // 汇总栏固定需要设置
/>
```

### Q: 行选择功能不工作？

**A:** 检查是否传入了 `rowSelection`：

```tsx
<MTable
  rowSelection={{
    type: 'checkbox',
    checkAll: true,
  }}
  rowSelectActionRender={(keys, rows) => (
    <Button>批量操作</Button>
  )}
/>
```

### Q: 排序不生效？

**A:** 排序是完全受控的，需要在 `onSearch` 中处理：

```tsx
<MTable
  columns={[
    {
      title: '年龄',
      dataIndex: 'age',
      sorter: true,  // 开启排序
    },
  ]}
  onSearch={({ sortParams }) => {
    // 使用 sortParams 请求后端排序
    console.log(sortParams);  // { orderBy: 'age', order: 'ASC' }
  }}
/>
```

## MSelect 使用问题

### Q: fieldNames 不生效？

**A:** 确保 options 中包含对应的字段：

```tsx
// ✅ 正确
<MSelect
  options={[
    { id: '1', name: '张三' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
/>

// ❌ 错误：options 中没有 id 和 name 字段
<MSelect
  options={[
    { value: '1', label: '张三' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

### Q: labelInValue 返回的值不对？

**A:** `labelInValue` 返回的是完整对象，而不是 value：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  labelInValue
  onChange={(value) => {
    console.log(value);  // { id: '1', name: '张三' }，不是 '1'
  }}
/>
```

## MRemoteSelect 使用问题

### Q: 远程搜索没有触发？

**A:** 检查以下几点：

1. 确保 `remoteSearch={true}`（默认值）
2. `request` 函数必须返回数组
3. 检查 `debounceWait` 是否过长

```tsx
<MRemoteSelect
  request={async ({ keyword }) => {
    const res = await fetch(`/api/users?q=${keyword}`);
    const data = await res.json();
    return data;  // ✅ 必须返回数组
    // return { list: data };  // ❌ 不能返回对象
  }}
/>
```

### Q: 分页加载不工作？

**A:** 确保：

1. 启用了分页：`pagination={{ pageSize: 20 }}`
2. `request` 函数使用了 `page` 和 `pageSize` 参数

```tsx
<MRemoteSelect
  request={async ({ keyword, page, pageSize }) => {
    const res = await fetch(
      `/api/users?q=${keyword}&page=${page}&size=${pageSize}`
    );
    return res.json();
  }}
  pagination={{ pageSize: 20 }}
/>
```

## MFormItem 使用问题

### Q: 只读态没有显示值？

**A:** 检查以下几点：

1. Form 是否设置了 initialValues 或调用了 setFieldsValue
2. `field` 属性是否与数据字段对应
3. 如果使用 `readonlyField`，确保该字段存在

```tsx
const [form] = Form.useForm();

useEffect(() => {
  form.setFieldsValue({
    name: '张三',
    status: 1,
  });
}, []);

<Form form={form}>
  <MFormItem
    label="姓名"
    field="name"  // 必须与数据字段对应
    editing={false}
  >
    <Input />
  </MFormItem>
</Form>
```

### Q: valueEnum 不生效？

**A:** 确保传入的 value 在 valueEnum 中存在：

```tsx
const statusEnum = {
  1: '启用',
  2: '禁用',
};

<MFormItem
  field="status"
  valueEnum={statusEnum}
  editing={false}
>
  <Select />
</MFormItem>

// 如果 form.getFieldValue('status') 返回 3
// 则不会显示映射值，而是显示 3
```

## MEditorCore 使用问题

### Q: 编辑器内容不更新？

**A:** 确保使用受控模式：

```tsx
// ✅ 正确
const [content, setContent] = useState('');

<MEditorCore
  value={content}
  onChange={setContent}
/>

// ❌ 错误
<MEditorCore
  defaultValue="初始内容"  // 不支持 defaultValue
/>
```

### Q: 图片上传失败？

**A:** 需要自定义上传逻辑：

```tsx
<MEditorCore
  editorConfig={{
    MENU_CONF: {
      uploadImage: {
        customUpload: async (file, insertFn) => {
          const formData = new FormData();
          formData.append('file', file);

          const res = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });

          const data = await res.json();
          insertFn(data.url, file.name);
        },
      },
    },
  }}
/>
```

## 性能问题

### Q: 表格渲染很慢？

**A:** 参考 [性能优化](advanced/performance.md#mtable-性能优化) 文档。

常见优化点：
1. 使用 `isReadonly={true}`（列表页）
2. 启用分页
3. columns 用 useMemo 缓存
4. 简化 render 函数

### Q: 页面加载慢？

**A:** 检查打包体积：

```bash
# 分析打包体积
npm install --save-dev webpack-bundle-analyzer
```

优化建议：
1. 按需引入组件
2. 使用 Tree Shaking
3. 代码分割和懒加载

## 兼容性问题

### Q: 在 IE11 中不工作？

**A:** 组件库不支持 IE11，最低支持以下浏览器：

- Chrome >= 60
- Firefox >= 60
- Safari >= 11
- Edge >= 79

### Q: React 18 兼容吗？

**A:** 完全兼容 React 17 和 React 18。

## 其他问题

### Q: 如何升级版本？

**A:**

```bash
# 查看最新版本
npm view @mac-arco-components/core versions

# 升级到最新版本
npm install @mac-arco-components/core@latest

# 升级到指定版本
npm install @mac-arco-components/core@0.3.2
```

升级后检查 CHANGELOG 了解breaking changes。

### Q: 如何反馈问题？

**A:** 提供以下信息：

1. 组件库版本
2. React 版本
3. 浏览器版本
4. 复现步骤
5. 最小化可复现代码

联系方式：[添加你的联系方式]

### Q: 可以贡献代码吗？

**A:** 欢迎贡献！请：

1. Fork 仓库
2. 创建特性分支
3. 提交 Pull Request
4. 等待代码审查

## 获取帮助

- 📖 [查看完整文档](README.md)
- 💬 [加入讨论群]（添加群链接）
- 🐛 [提交 Issue]（添加 Issue 链接）
