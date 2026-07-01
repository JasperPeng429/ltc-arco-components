# MFormItem 表单项

基于 Arco Design `Form.Item` 封装的增强表单项组件，支持编辑/只读一体化切换、智能格式化显示、枚举映射等，简化表单详情页开发。

## 特性

- 编辑/只读切换：通过 `editing` 一键切换，同一个 FormItem 在编辑和只读态之间无缝切换
- 智能格式化：只读态自动识别数据类型并格式化显示（数字千分位、日期时间、枚举映射、数组拼接）
- 空值清理：提交时自动过滤空值（`nil`、`''`、`[]`），避免脏数据
- 枚举映射：`valueEnum` 自动将值映射为文本，支持单值和数组
- 灵活渲染：三层渲染策略（`renderItem` / `readonlyField` / 默认格式化）
- 嵌套字段支持：`field="user.name"` 等嵌套路径自动解析
- 前后缀装饰：只读态支持 `prefix` 和 `suffix`

## 安装

```bash
npm install @mac-arco-components/core
```

前置依赖（peerDependencies）：

- `@arco-design/web-react` >= 2.0.0
- `react` >= 17.0.0

## 基础用法

```tsx
import { MFormItem } from '@mac-arco-components/core';
import { Form, Input } from '@arco-design/web-react';

function App() {
  const [editing, setEditing] = useState(true);

  return (
    <Form>
      <MFormItem
        label="用户名"
        field="name"
        editing={editing}
      >
        <Input placeholder="请输入用户名" />
      </MFormItem>

      <MFormItem
        label="年龄"
        field="age"
        editing={editing}
      >
        <Input placeholder="请输入年龄" />
      </MFormItem>
    </Form>
  );
}
```

`editing={true}` 时显示输入框，`editing={false}` 时显示格式化后的值。

## 枚举映射

```tsx
const statusEnum = {
  1: '启用',
  2: '禁用',
  3: '待审核',
};

<MFormItem
  label="状态"
  field="status"
  editing={editing}
  valueEnum={statusEnum}
>
  <Select
    options={[
      { label: '启用', value: 1 },
      { label: '禁用', value: 2 },
      { label: '待审核', value: 3 },
    ]}
  />
</MFormItem>
```

只读态自动显示 "启用" / "禁用" / "待审核"，支持数组值：`[1, 2]` → `"启用,禁用"`。

## 自定义只读渲染

```tsx
<MFormItem
  label="头像"
  field="avatar"
  editing={editing}
  renderItem={(value) => (
    <img src={value} alt="avatar" style={{ width: 40, height: 40 }} />
  )}
>
  <Upload />
</MFormItem>
```

`renderItem` 接收两个参数：
- `value`：当前字段值（已处理 `targetName`）
- `values`：整个表单的值对象

空值（`nil`）自动拦截并显示 `--`，如需自定义空值显示，使用 `readonly.isFakeField`。

## 显示不同字段

编辑时填写 `userId`，只读时显示 `userName`：

```tsx
<MFormItem
  label="负责人"
  field="userId"
  editing={editing}
  readonlyField="userName"  // 只读时从 values.userName 取值
>
  <Select options={userList} />
</MFormItem>
```

## 智能格式化规则

只读态默认渲染规则（优先级从上到下）：

| 数据类型 | 示例输入 | 格式化输出 |
|----------|----------|------------|
| `nil` / `''` | `undefined`, `null`, `""` | `--`（灰色） |
| 枚举值 | `1`（`valueEnum={1:'启用'}`） | `启用` |
| 数字 | `1234567` | `1,234,567`（千分位） |
| 数组 | `[1, 2, 3]` | `1,2,3` |
| 日期字符串 | `2024-01-01T12:00:00.000Z` | `2024-01-01 12:00:00` |
| 其他 | `"hello"` | `hello` |

### 支持的日期格式

- ISO 8601 带毫秒：`2024-01-01T12:00:00.000Z`
- ISO 8601 不带毫秒：`2024-01-01T12:00:00Z`
- 空格分隔（秒）：`2024-01-01 12:00:00`
- 空格分隔（分）：`2024-01-01 12:00`
- 纯日期：`2024-01-01`

所有日期统一转换为 UTC 格式 `YYYY-MM-DD HH:mm:ss`。

## 前后缀装饰

```tsx
<MFormItem
  label="金额"
  field="amount"
  editing={editing}
  readonly={{
    prefix: '¥',
    suffix: '元',
  }}
>
  <InputNumber />
</MFormItem>
```

只读时显示：`¥ 1,234,567 元`

## 对象字段取值

表单值是对象，只读时取对象的某个字段：

```tsx
// form.values.user = { id: 1, name: 'Alice' }

<MFormItem
  label="用户"
  field="user"
  editing={editing}
  readonly={{
    targetName: 'name',  // 只读时显示 user.name
  }}
>
  <Select />
</MFormItem>
```

## 假字段（不校验空值）

某些字段不存在于表单中，但需要显示（如计算字段、派生值）：

```tsx
<MFormItem
  label="总计"
  field="total"
  editing={false}
  readonly={{
    isFakeField: true,  // 即使 total 为空也不显示 "--"
  }}
  renderItem={(_, values) => {
    const total = values.price * values.quantity;
    return `¥ ${total.toLocaleString()}`;
  }}
>
  {null}
</MFormItem>
```

## 嵌套字段

```tsx
<MFormItem
  label="城市"
  field="address.city"  // 嵌套字段自动解析
  editing={editing}
>
  <Input />
</MFormItem>
```

## 空值清理

组件内置 `formatter`，提交时自动清理空值：

| 原始值 | 清理后 |
|--------|--------|
| `null` / `undefined` | `undefined` |
| `''` | `undefined` |
| `[]` | `undefined` |
| `0` / `false` | 保留 |

避免提交 `{ name: '', age: null }` 等脏数据。

## API

### MFormItem Props

继承 Arco Design `FormItemProps`，额外支持：

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| editing | `boolean` | 否 | `true` | 是否编辑态 |
| valueEnum | `Record<string \| number, string>` | 否 | — | 枚举映射表 |
| renderItem | `(value, values) => ReactNode` | 否 | — | 自定义只读渲染 |
| readonlyField | `string` | 否 | — | 只读时显示的字段名 |
| readonly | `ReadOnlyConfig` | 否 | — | 只读态额外配置 |

### ReadOnlyConfig

| 属性 | 类型 | 说明 |
|------|------|------|
| targetName | `string` | 对象类型值的目标字段名，展示 `value[targetName]` |
| prefix | `string \| ReactNode` | 前缀 |
| suffix | `string \| ReactNode` | 后缀 |
| isFakeField | `boolean` | 是否为假字段（不进行空值判断） |

## 渲染优先级

只读态的渲染优先级：

1. **renderItem**：完全自定义渲染（空值已拦截，除非设置 `isFakeField`）
2. **readonlyField**：显示表单中的其他字段，使用默认格式化
3. **默认格式化**：按照智能格式化规则自动渲染

## 注意事项

- `renderItem` 的空值拦截可通过 `readonly.isFakeField` 关闭
- 日期格式化依赖 `dayjs`，非标准格式不会被识别（如纯时间戳数字）
- `valueEnum` 映射支持数组值，会自动用逗号拼接
- `formatter` 清理空值在表单提交时生效，不影响表单内部状态
- 嵌套字段（`field="a.b.c"`）使用 `getFieldValue` 解析，兼容 Arco Form 规范
- 只读态的 `--` 颜色为 `#86909c`（Arco 默认灰色）

## 使用场景

典型的"详情页/编辑页"一体化场景：

```tsx
function UserDetail({ userId }) {
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  return (
    <div>
      <Button onClick={() => setEditing(!editing)}>
        {editing ? '取消' : '编辑'}
      </Button>

      <Form form={form}>
        <MFormItem label="姓名" field="name" editing={editing}>
          <Input />
        </MFormItem>

        <MFormItem
          label="状态"
          field="status"
          editing={editing}
          valueEnum={{ 1: '正常', 2: '禁用' }}
        >
          <Select options={[...]} />
        </MFormItem>

        <MFormItem
          label="创建时间"
          field="createdAt"
          editing={false}  // 时间字段永久只读
        >
          {null}
        </MFormItem>
      </Form>
    </div>
  );
}
```

一个表单，两种形态，无需写两套 JSX。
