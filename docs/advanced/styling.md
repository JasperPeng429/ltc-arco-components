# 自定义样式

## 组件库样式架构

Mac-Arco-Components 基于 styled-components 管理样式，具有以下特点：

- ✅ **零 CSS 文件**：无需单独引入组件样式
- ✅ **作用域隔离**：所有样式都限定在组件内部
- ✅ **主题继承**：继承 Arco Design 的主题系统
- ✅ **易于覆盖**：提供标准的样式覆盖方式

## 全局样式覆盖

### 方式一：使用 className

大多数组件都支持传入 `className`：

```tsx
import styled from 'styled-components';

const StyledTable = styled.div`
  .m-table {
    .arco-table-td {
      padding: 20px 15px;
    }
    .arco-table-tfoot .arco-table-td {
      background-color: #e6f7ff;
    }
  }
`;

function MyTable() {
  return (
    <StyledTable>
      <MTable {...props} />
    </StyledTable>
  );
}
```

### 方式二：全局 CSS

在全局样式文件中覆盖：

```css
/* global.css */
.m-table .arco-table-td {
  padding: 20px 15px;
}

.m-table .arco-table-tfoot .arco-table-td {
  background-color: #e6f7ff;
}
```

## 按组件自定义

### MTable 样式覆盖

```tsx
import styled from 'styled-components';

const CustomWrapper = styled.div`
  .m-table {
    /* 单元格样式 */
    .arco-table-td {
      padding: 20px 15px;
      font-size: 14px;
    }

    /* 表头样式 */
    .arco-table-th {
      background-color: #f5f7fa;
      font-weight: 600;
    }

    /* 汇总栏样式 */
    .arco-table-tfoot .arco-table-td {
      background-color: #fff7e6;
      font-weight: 700;
    }

    /* 斑马纹 */
    .arco-table-tr:nth-child(even) {
      background-color: #fafafa;
    }
  }
`;

<CustomWrapper>
  <MTable {...props} />
</CustomWrapper>
```

### MFormItem 样式覆盖

```tsx
const CustomForm = styled.div`
  .arco-form-item {
    margin-bottom: 24px;
  }

  .arco-form-item-label-col {
    font-weight: 600;
    color: #333;
  }

  /* 只读态样式 */
  .readonly-value {
    color: #666;
    padding: 8px 0;
  }
`;
```

### MEditorCore 样式覆盖

```tsx
const CustomEditor = styled.div`
  /* 工具栏样式 */
  .w-e-toolbar {
    border-color: #e0e0e0;
    background-color: #fafafa;
  }

  /* 编辑区域样式 */
  .w-e-text-container {
    background-color: #fff;

    p {
      line-height: 1.8;
    }
  }
`;
```

## 主题定制

### 使用 Arco Design 主题

组件库继承 Arco Design 的主题系统：

```tsx
import { ConfigProvider } from '@arco-design/web-react';

<ConfigProvider
  theme={{
    primaryColor: '#165DFF',
    successColor: '#00B42A',
    warningColor: '#FF7D00',
    errorColor: '#F53F3F',
  }}
>
  <App />
</ConfigProvider>
```

### 修改 CSS 变量

Arco Design 支持通过 CSS 变量全局修改主题：

```css
:root {
  --color-primary-6: #165DFF;
  --color-bg-1: #FFFFFF;
  --color-bg-2: #F7F8FA;
  --color-text-1: #1D2129;
  --color-text-2: #4E5969;
  --color-border: #E5E6EB;
}
```

## 响应式样式

使用 styled-components 的媒体查询：

```tsx
const ResponsiveWrapper = styled.div`
  .m-table {
    /* 桌面端 */
    .arco-table-td {
      padding: 16px 12px;
    }

    /* 平板端 */
    @media (max-width: 768px) {
      .arco-table-td {
        padding: 12px 8px;
        font-size: 13px;
      }
    }

    /* 移动端 */
    @media (max-width: 480px) {
      .arco-table-td {
        padding: 8px 4px;
        font-size: 12px;
      }
    }
  }
`;
```

## 常用样式类名

### MTable

| 类名 | 说明 |
|------|------|
| `.m-table` | 表格容器 |
| `.arco-table-td` | 表格单元格 |
| `.arco-table-th` | 表头单元格 |
| `.arco-table-tfoot` | 汇总栏 |
| `.arco-table-tr` | 表格行 |

### MFormItem

| 类名 | 说明 |
|------|------|
| `.arco-form-item` | 表单项容器 |
| `.arco-form-item-label-col` | 标签列 |
| `.arco-form-item-wrapper-col` | 内容列 |
| `.readonly-value` | 只读态值 |

### MEditorCore

| 类名 | 说明 |
|------|------|
| `.w-e-toolbar` | 工具栏 |
| `.w-e-text-container` | 编辑区域 |
| `.w-e-text` | 文本内容 |

## 最佳实践

### 1. 使用 styled-components 封装

```tsx
// TableStyles.tsx
import styled from 'styled-components';

export const StyledTable = styled.div`
  .m-table {
    .arco-table-td {
      padding: 20px 15px;
    }
  }
`;

// 使用
import { StyledTable } from './TableStyles';

<StyledTable>
  <MTable {...props} />
</StyledTable>
```

### 2. 创建主题配置文件

```tsx
// theme.ts
export const customTheme = {
  table: {
    cellPadding: '20px 15px',
    headerBg: '#f5f7fa',
    footerBg: '#fff7e6',
  },
  form: {
    labelWeight: 600,
    itemMargin: '24px',
  },
};

// 使用
const CustomWrapper = styled.div`
  .m-table .arco-table-td {
    padding: ${(props) => props.theme.table.cellPadding};
  }
`;
```

### 3. 避免过度覆盖

只覆盖需要修改的样式，保持组件库的默认行为：

```tsx
// ✅ 好的做法
const Wrapper = styled.div`
  .m-table .arco-table-td {
    padding: 20px;  // 只修改内边距
  }
`;

// ❌ 不好的做法
const Wrapper = styled.div`
  .m-table .arco-table-td {
    padding: 20px;
    display: flex;  // 修改布局可能破坏功能
    position: relative;
    z-index: 999;
  }
`;
```

## 调试样式

使用浏览器开发者工具查看实际渲染的类名和样式：

1. 打开浏览器开发者工具（F12）
2. 选择元素检查器
3. 找到目标元素
4. 查看 computed 样式和应用的类名
5. 在 Sources 面板查找 styled-components 生成的样式

## 常见问题

### Q: 样式不生效？

A: 检查以下几点：
1. 类名是否正确
2. 选择器优先级是否足够
3. styled-components 是否正确导入
4. 是否被其他全局样式覆盖

### Q: 如何提高样式优先级？

A: 使用更具体的选择器或增加权重：

```tsx
// 提高优先级
const Wrapper = styled.div`
  .m-table.m-table .arco-table-td {
    padding: 20px;
  }
`;
```

### Q: 如何调试 styled-components？

A: 启用 displayName：

```tsx
// babel 配置
{
  "plugins": [
    ["styled-components", {
      "displayName": true,
      "ssr": false
    }]
  ]
}
```
