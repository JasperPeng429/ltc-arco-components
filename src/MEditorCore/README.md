# MEditorCore 富文本编辑器

基于 wangeditor 封装的富文本编辑器组件，支持编辑/只读切换、字数限制、高度限制、工具栏定制等，开箱即用。

## 特性

- 编辑/只读切换：通过 `editable` 一键切换，只读模式隐藏工具栏并禁用编辑
- 初始值注入：通过 `defaultHtml` 原生机制注入初始值，初始化不触发 onChange
- 程序化写入隔离：非聚焦状态下 `setHtml` 触发的 onChange 自动拦截，避免误回调
- 字数限制：内置 `maxLength` 支持
- 高度限制：`maxHeight` 限制最大高度，超出滚动
- 工具栏定制：默认工具栏开箱即用，支持通过 `toolbarConfig` 完全自定义
- 额外内容区：`extra` + `extraPosition` 在编辑器四角放置自定义内容
- 国际化：自动读取 `localStorage['arco-lang']` 同步 wangeditor 语言

## 安装

```bash
npm install @mac-arco-components/core
```

前置依赖（peerDependencies）：

- `@wangeditor/editor` >= 5.0.0
- `@wangeditor/editor-for-react` >= 1.0.0
- `react` >= 17.0.0

## 基础用法

```tsx
import { MEditorCore } from '@mac-arco-components/core';
import { useState } from 'react';

function App() {
  const [content, setContent] = useState('');

  return (
    <MEditorCore
      value={content}
      placeholder="请输入内容..."
      onChange={(html) => setContent(html)}
    />
  );
}
```

## 编辑/只读切换

```tsx
function App() {
  const [content, setContent] = useState('<p>已有内容</p>');
  const [readonly, setReadonly] = useState(false);

  return (
    <div>
      <button onClick={() => setReadonly(!readonly)}>
        {readonly ? '编辑' : '只读'}
      </button>
      <MEditorCore
        value={content}
        editable={!readonly}
        onChange={setContent}
      />
    </div>
  );
}
```

| editable | 表现 |
|----------|------|
| `true`（默认） | 显示工具栏，内容可编辑 |
| `false` | 隐藏工具栏，背景变灰，内容只读 |

## 字数限制

```tsx
<MEditorCore
  value={content}
  maxLength={500}
  onChange={setContent}
/>
```

超出限制后编辑器自动阻止输入。

## 高度限制

```tsx
<MEditorCore
  value={content}
  maxHeight="400px"  // 超出 400px 内容滚动
  onChange={setContent}
/>
```

最小高度固定为 200px。不传 `maxHeight` 则内容自动撑开。

## 自定义工具栏

```tsx
<MEditorCore
  value={content}
  onChange={setContent}
  toolbarConfig={{
    toolbarKeys: [
      'bold',
      'italic',
      'underline',
      '|',
      'insertLink',
      'insertImage',
    ],
  }}
/>
```

默认工具栏按钮：

| 按钮 | 说明 |
|------|------|
| `headerSelect` | 标题级别 |
| `blockquote` | 引用 |
| `bold` / `italic` / `underline` / `through` | 加粗 / 斜体 / 下划线 / 删除线 |
| `color` / `bgColor` | 文字颜色 / 背景色 |
| `clearStyle` | 清除样式 |
| `emotion` | 表情 |
| `group-image` | 插入/上传图片 |
| `undo` / `redo` | 撤销 / 重做 |

详细的 toolbarKeys 列表参考 [wangeditor 文档](https://www.wangeditor.com/v5/toolbar-config.html)。

## 自定义编辑器配置

```tsx
<MEditorCore
  value={content}
  onChange={setContent}
  editorConfig={{
    placeholder: '请输入内容...',
    maxLength: 1000,
    scroll: false,
    // 完全透传 wangeditor IEditorConfig
  }}
/>
```

`editorConfig` 会与默认配置做 `...` 浅合并，默认配置：

```ts
{
  autoFocus: false,
  hoverbarKeys: {
    image: { menuKeys: [] },
  },
}
```

## 额外内容区

```tsx
<MEditorCore
  value={content}
  onChange={setContent}
  extra={
    <span style={{ color: '#999' }}>
      共 {content.length} 字
    </span>
  }
  extraPosition="bottom-right"  // 默认值
/>
```

`extraPosition` 可选值：

| 值 | 位置 |
|----|------|
| `bottom-right`（默认） | 右下角 |
| `bottom-left` | 左下角 |
| `top-right` | 右上角 |
| `top-left` | 左上角 |

## 获取 editor 实例

```tsx
import { useRef } from 'react';
import type { IDomEditor } from '@wangeditor/editor';

function App() {
  const editorRef = useRef<IDomEditor | null>(null);

  return (
    <MEditorCore
      value={content}
      onChange={setContent}
      onCreated={(editor) => {
        editorRef.current = editor;
      }}
    />
  );
}
```

通过 `onCreated` 拿到 wangeditor 原始实例，可用于调用 `editor.getText()`、`editor.isEmpty()` 等底层 API。

## API

### MEditorCore Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| value | `string` | 否 | — | 编辑器内容（HTML） |
| onChange | `(html: string) => void` | 否 | — | 内容变化回调，空值自动转为 `''` |
| onEditorChange | `(editor: IDomEditor) => void` | 否 | — | 变化回调（高级版），返回 editor 实例 |
| onCreated | `(editor: IDomEditor) => void` | 否 | — | 编辑器创建完成回调 |
| editable | `boolean` | 否 | `true` | 是否可编辑 |
| placeholder | `string` | 否 | — | 占位提示 |
| maxHeight | `string` | 否 | — | 最大高度（如 `'400px'`），不传则自动撑开 |
| maxLength | `number` | 否 | — | 字数限制 |
| toolbarConfig | `Partial<IToolbarConfig>` | 否 | — | 工具栏配置，与默认合并 |
| editorConfig | `Partial<IEditorConfig>` | 否 | — | 编辑器配置，与默认合并 |
| extra | `ReactNode` | 否 | — | 额外内容（如字数统计、保存状态） |
| extraPosition | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | 否 | `'bottom-right'` | extra 内容位置 |

## 自定义样式

组件使用 styled-components 管理样式，通过 `.mac-editor-core` 类名限定作用域。可直接覆盖内部类名：

```tsx
import styled from 'styled-components';

const CustomWrapper = styled.div`
  .mac-editor-core {
    border-color: #165dff;

    .editor-container.readonly .w-e-text-container {
      background-color: #f0f5ff;
    }

    .w-e-text-container [data-slate-editor] {
      padding: 8px 16px;
    }
  }
`;

<CustomWrapper>
  <MEditorCore {...props} />
</CustomWrapper>
```

## 注意事项

- 组件初始化使用 `defaultHtml` 注入初始值，不会触发 `onChange`，无需外层做额外防抖
- 程序化写入（`setHtml`）只在编辑器**失焦**时执行，且不触发 `onChange`；只有用户聚焦编辑时才会回调
- `toolbarConfig` 和 `editorConfig` 是浅合并，传入的字段会覆盖默认值中对应的 key
- 国际化通过读取 `localStorage['arco-lang']` 自动同步，值为 `'zh-CN'` 以外的字符串时切换为英文
- `extra` 内容位于编辑器容器内，相对于 `.mac-editor-core` 绝对定位
