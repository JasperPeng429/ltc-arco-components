# mac-arco-components

基于 Arco Design 的通用组件库。

## 特性

- 🎯 **MSelect**：增强版 Select，支持 `fieldNames` 自定义字段映射（对齐 AntD API）
- 🔍 **MRemoteSelect**：远程搜索 Select（受控模式），支持搜索、分页、自定义渲染
- 📦 轻量级设计，组件只负责 UI 渲染，不包含业务逻辑
- 🔧 完全兼容 Arco Design Select 的所有原生 Props
- 💪 TypeScript 类型安全

## 安装

### 从公司私有 npm 安装

```bash
# 方式 1：指定 registry
npm install @mac-arco-components/core --registry=http://maven-local.tec-develop.cn/repository/tec-npm/

# 方式 2：配置 .npmrc 后安装（推荐）
echo "registry=http://maven-local.tec-develop.cn/repository/tec-npm/" > .npmrc
npm install @mac-arco-components/core
```

## Peer Dependencies

```json
{
  "react": "^17.0.0 || ^18.0.0",
  "react-dom": "^17.0.0 || ^18.0.0",
  "@arco-design/web-react": "^2.0.0"
}
```

## 快速开始

### MSelect

增强版 Select 组件，支持自定义字段映射。

```tsx
import { MSelect } from '@mac-arco-components/core';

// 自定义字段映射
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={(value) => console.log(value)} // '1'
/>

// labelInValue 模式
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  labelInValue
  onChange={(value) => console.log(value)} // { id: '1', name: '张三' }
/>
```

[查看完整文档](./src/MSelect/README.md)

### MRemoteSelect

远程搜索 Select 组件（受控模式）。

```tsx
import { MRemoteSelect } from '@mac-arco-components/core';
import { useRequest } from 'ahooks';

function UserSelect() {
  const [keyword, setKeyword] = useState('');

  const { data, loading } = useRequest(
    async () => {
      const res = await fetch(`/api/users?name=${keyword}`);
      return res.json();
    },
    { refreshDeps: [keyword] }
  );

  return (
    <MRemoteSelect
      options={data || []}
      loading={loading}
      onSearch={setKeyword}
      fieldNames={{ value: 'id', label: 'name' }}
      renderLabel={(item) => `${item.name} (${item.email})`}
    />
  );
}
```

[查看完整文档](./src/MRemoteSelect/README.md)

## 组件列表

| 组件 | 说明 | 文档 |
|------|------|------|
| MSelect | 增强版 Select，支持 fieldNames | [README](./src/MSelect/README.md) |
| MRemoteSelect | 远程搜索 Select（受控模式） | [README](./src/MRemoteSelect/README.md) |

## 设计理念

### 受控组件设计

本组件库采用受控组件设计，组件只负责 UI 渲染和交互逻辑，不包含业务逻辑（如 HTTP 请求）。

**优势：**
- ✅ 组件职责单一，易于维护
- ✅ 灵活性高，支持任意数据源
- ✅ 易于测试（直接传 mock 数据）
- ✅ 包体积小

### 与 Arco Design 的关系

本组件库基于 Arco Design 封装，完全兼容 Arco Design 的所有原生 Props，只是在此基础上增强了功能。

## 发布

```bash
# 登录私有 npm（首次）
npm login --registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/

# 发布
npm publish

# 快捷发版
npm run release:patch   # 补丁版本 0.0.1 -> 0.0.2
npm run release:minor   # 次版本   0.0.1 -> 0.1.0
npm run release:major   # 主版本   0.0.1 -> 1.0.0
```

> 发布目标：`tecdo-npm-snapshot`（hosted），安装来源：`tec-npm`（group）

## 开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 本地开发调试
npm link
# 在项目目录执行
npm link @mac-arco-components/core
```

## License

MIT
