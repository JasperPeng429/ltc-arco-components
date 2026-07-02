# MEditorCore - 富文本编辑器

基于 wangeditor 封装的富文本编辑器组件。

## 特性

- ✅ **开箱即用**：无需复杂配置
- ✅ **编辑/只读切换**：支持动态切换编辑和只读模式
- ✅ **字数限制**：支持设置最大字数
- ✅ **高度限制**：支持设置最大高度，超出滚动
- ✅ **自定义工具栏**：支持自定义工具栏按钮
- ✅ **受控组件**：完全受控的 value 和 onChange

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
      <MEditorCore value={content} editable={!readonly} onChange={setContent} />
    </div>
  );
}
```

## 字数限制

```tsx
<MEditorCore value={content} maxLength={500} onChange={setContent} />
```

## 高度限制

```tsx
<MEditorCore
  value={content}
  maxHeight="400px" // 超出 400px 滚动
  onChange={setContent}
/>
```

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
      '|',
      'bulletedList',
      'numberedList',
    ],
  }}
/>
```

## 完整示例

```tsx
function ArticleEditor() {
  const [content, setContent] = useState('');
  const [editor, setEditor] = useState(null);

  const handleSave = async () => {
    if (!content) {
      Message.warning('请输入内容');
      return;
    }

    // 获取纯文本
    const text = editor?.getText() || '';

    // 保存到服务器
    await saveArticle({
      content,
      text,
      wordCount: text.length,
    });
  };

  return (
    <div>
      <MEditorCore
        value={content}
        onChange={setContent}
        onCreated={setEditor}
        placeholder="请输入文章内容..."
        maxLength={5000}
        maxHeight="600px"
      />
      <Button type="primary" onClick={handleSave}>
        保存
      </Button>
    </div>
  );
}
```

## Props API

| 属性           | 类型                                                           | 默认值           | 说明                     |
| -------------- | -------------------------------------------------------------- | ---------------- | ------------------------ |
| value          | `string`                                                       | -                | 编辑器内容 HTML          |
| onChange       | `(html: string) => void`                                       | -                | 内容变化回调             |
| onEditorChange | `(editor: IDomEditor) => void`                                 | -                | 高级版变化回调           |
| onCreated      | `(editor: IDomEditor) => void`                                 | -                | 编辑器创建完成回调       |
| editable       | `boolean`                                                      | `true`           | 是否可编辑               |
| placeholder    | `string`                                                       | -                | 占位提示                 |
| maxHeight      | `string`                                                       | -                | 最大高度（如 `'400px'`） |
| maxLength      | `number`                                                       | -                | 字数限制                 |
| toolbarConfig  | `Partial<IToolbarConfig>`                                      | -                | 工具栏配置               |
| editorConfig   | `Partial<IEditorConfig>`                                       | -                | 编辑器配置               |
| renderToolbar  | `(editor: IDomEditor) => ReactNode`                            | -                | 自定义工具栏渲染         |
| extra          | `ReactNode`                                                    | -                | 额外内容渲染             |
| extraPosition  | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | `'bottom-right'` | extra 内容位置           |
| locale         | `Partial<MEditorCoreLocale>`                                   | -                | 国际化配置               |

## 常用工具栏按钮

```tsx
const toolbarKeys = [
  // 字体样式
  'bold',           // 加粗
  'italic',         // 斜体
  'underline',      // 下划线
  'through',        // 删除线

  // 标题
  'header1',
  'header2',
  'header3',

  // 颜色
  'color',          // 文字颜色
  'bgColor',        // 背景色

  // 对齐
  'justifyLeft',
  'justifyCenter',
  'justifyRight',

  // 列表
  'bulletedList',   // 无序列表
  'numberedList',   // 有序列表

  // 插入
  'insertLink',     // 链接
  'insertImage',    // 图片
  'insertTable',    // 表格
  'codeBlock',      // 代码块

  // 其他
  'undo',           // 撤销
  'redo',           // 重做
  'fullScreen',     // 全屏

  '|',              // 分隔线
];
```

## 使用场景

### 1. 文章编辑器

```tsx
<MEditorCore
  value={article.content}
  onChange={(content) => setArticle({ ...article, content })}
  maxLength={10000}
  placeholder="请输入文章内容..."
/>
```

### 2. 富文本评论

```tsx
<MEditorCore
  value={comment}
  onChange={setComment}
  maxHeight="200px"
  toolbarConfig={{
    toolbarKeys: ['bold', 'italic', 'insertLink', 'insertImage'],
  }}
  placeholder="发表你的评论..."
/>
```

### 3. 审批意见

```tsx
<MEditorCore
  value={approvalComment}
  editable={canApprove}
  onChange={setApprovalComment}
  maxLength={500}
/>
```

## 高级用法

### 获取纯文本

```tsx
const [editor, setEditor] = useState(null);

<MEditorCore
  onCreated={setEditor}
  {...props}
/>

// 获取纯文本
const text = editor?.getText();
```

### 插入内容

```tsx
const [editor, setEditor] = useState(null);

<MEditorCore
  onCreated={setEditor}
  {...props}
/>

// 插入 HTML
editor?.dangerouslyInsertHtml('<p>插入的内容</p>');
```

### 自定义上传图片

```tsx
<MEditorCore
  editorConfig={{
    MENU_CONF: {
      uploadImage: {
        customUpload: async (file, insertFn) => {
          const url = await uploadImage(file);
          insertFn(url, file.name);
        },
      },
    },
  }}
  {...props}
/>
```

## 注意事项

- 编辑器基于 wangeditor v5，详细配置参考 [wangeditor 文档](https://www.wangeditor.com/)
- `value` 是 HTML 字符串，保存到数据库时注意 XSS 防护
- `maxLength` 限制的是纯文本字符数，不包括 HTML 标签
- 只读模式下工具栏会自动隐藏

## 相关文档

- [wangeditor 官方文档](https://www.wangeditor.com/)
