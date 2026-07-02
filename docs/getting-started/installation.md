# 安装配置

## 前置依赖

确保你的项目满足以下要求：

```json
{
  "@arco-design/web-react": "^2.0.0",
  "react": "^17.0.0 || ^18.0.0",
  "react-dom": "^17.0.0 || ^18.0.0"
}
```

## 安装组件库

### 方式一：指定 registry 安装

```bash
npm install @mac-arco-components/core --registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

### 方式二：配置 .npmrc（推荐）

在项目根目录创建或编辑 `.npmrc` 文件：

```ini
@mac-arco-components:registry=http://maven-local.tec-develop.cn/repository/tecdo-npm-snapshot/
```

然后执行：

```bash
npm install @mac-arco-components/core
# 或
yarn add @mac-arco-components/core
```

## 安装 Arco Design

如果项目中还没有安装 Arco Design：

```bash
npm install @arco-design/web-react
```

## 引入样式

在你的应用入口文件（如 `src/index.tsx` 或 `src/App.tsx`）中引入 Arco Design 样式：

```tsx
import '@arco-design/web-react/dist/css/arco.css';
```

## TypeScript 配置

组件库已内置完整的类型定义，无需额外配置。

如果遇到类型找不到的问题，请检查 `tsconfig.json`：

```json
{
  "compilerOptions": {
    "moduleResolution": "node",
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```

## 验证安装

创建一个简单的测试文件验证安装成功：

```tsx
import { MTable } from '@mac-arco-components/core';

function App() {
  return (
    <MTable
      dataSource={[
        { key: '1', name: '张三', age: 28 },
      ]}
      columns={[
        { title: '姓名', dataIndex: 'name' },
        { title: '年龄', dataIndex: 'age' },
      ]}
      isReadonly={true}
    />
  );
}

export default App;
```

如果能正常显示表格，说明安装成功！

## 下一步

- [快速上手](quick-start.md) - 5 分钟快速入门教程
- [组件文档](../components/MTable.md) - 查看详细的组件 API
