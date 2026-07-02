# MFormItem - 增强版 FormItem

支持编辑/只读一体化切换，智能格式化显示的表单项组件。

## 特性

- ✅ **编辑/只读切换**：一个组件同时支持编辑和只读模式
- ✅ **智能格式化**：自动格式化数字、日期、枚举等数据
- ✅ **枚举映射**：支持 valueEnum 映射值
- ✅ **自定义渲染**：支持 renderItem 自定义只读态
- ✅ **字段切换**：编辑和只读可显示不同字段
- ✅ **完全继承**：继承 Arco FormItem 所有功能

## 基础用法

```tsx
import { MFormItem } from '@mac-arco-components/core';
import { Form, Input } from '@arco-design/web-react';

function UserForm() {
  const [editing, setEditing] = useState(true);

  return (
    <Form>
      <MFormItem label="用户名" field="name" editing={editing}>
        <Input placeholder="请输入用户名" />
      </MFormItem>

      <MFormItem label="年龄" field="age" editing={editing}>
        <InputNumber />
      </MFormItem>
    </Form>
  );
}
```

## 枚举映射

```tsx
const statusEnum = {
  1: '启用',
  2: '禁用',
  3: '待审核',
};

<MFormItem label="状态" field="status" editing={editing} valueEnum={statusEnum}>
  <Select
    options={[
      { label: '启用', value: 1 },
      { label: '禁用', value: 2 },
      { label: '待审核', value: 3 },
    ]}
  />
</MFormItem>
```

只读态自动显示 "启用" / "禁用" / "待审核"。

## 自定义只读渲染

```tsx
<MFormItem
  label="头像"
  field="avatar"
  editing={editing}
  renderItem={(value) => (
    <img src={value} alt="avatar" style={{ width: 60, height: 60 }} />
  )}
>
  <Upload />
</MFormItem>
```

## 显示不同字段

编辑时填写 `userId`，只读时显示 `userName`：

```tsx
<MFormItem
  label="负责人"
  field="userId"
  editing={editing}
  readonlyField="userName"
>
  <Select options={userList} />
</MFormItem>
```

## 智能格式化规则

只读态默认自动格式化：

| 数据类型   | 输入                         | 格式化输出            |
| ---------- | ---------------------------- | --------------------- |
| 空值       | `null`, `undefined`, `""`    | `--`（灰色）          |
| 枚举       | `1` + `valueEnum={1:'启用'}` | `启用`                |
| 数字       | `1234567`                    | `1,234,567`（千分位） |
| 数组       | `[1, 2, 3]`                  | `1,2,3`               |
| 日期字符串 | `2024-01-01T12:00:00.000Z`   | `2024-01-01 12:00:00` |

支持的日期格式：
- ISO 8601：`2024-01-01T12:00:00.000Z`
- 空格分隔：`2024-01-01 12:00:00`
- 纯日期：`2024-01-01`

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

只读显示：`¥ 1,234,567 元`

## 完整示例：详情页/编辑页一体化

```tsx
function UserDetail({ userId }) {
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    // 加载用户数据
    fetchUserData(userId).then(data => {
      form.setFieldsValue(data);
    });
  }, [userId]);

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
          label="注册时间"
          field="createdAt"
          editing={false}  // 永久只读
        >
          {null}
        </MFormItem>
      </Form>

      {editing && (
        <Button type="primary" onClick={() => form.submit()}>
          保存
        </Button>
      )}
    </div>
  );
}
```

## Props API

| 属性          | 类型                                                     | 默认值 | 说明                        |
| ------------- | -------------------------------------------------------- | ------ | --------------------------- |
| editing       | `boolean`                                                | `true` | 是否编辑态                  |
| valueEnum     | `Record<string \| number, string>`                       | -      | 枚举映射表                  |
| renderItem    | `(value: any, values: Record<string, any>) => ReactNode` | -      | 自定义只读渲染              |
| readonlyField | `string`                                                 | -      | 只读时显示的字段名          |
| readonly      | `ReadOnlyConfig`                                         | -      | 只读态额外配置              |
| ...rest       | -                                                        | -      | 继承 Arco FormItem 所有属性 |

### ReadOnlyConfig

| 属性        | 类型                  | 默认值  | 说明                           |
| ----------- | --------------------- | ------- | ------------------------------ |
| targetName  | `string`              | -       | 对象类型的目标字段名           |
| prefix      | `string \| ReactNode` | -       | 前缀                           |
| suffix      | `string \| ReactNode` | -       | 后缀                           |
| isFakeField | `boolean`             | `false` | 是否为假字段（不进行空值判断） |

## 使用场景

### 1. 详情/编辑页一体化

避免维护两套页面，一个组件同时支持详情和编辑：

```tsx
<MFormItem label="用户名" field="username" editing={isEditing}>
  <Input />
</MFormItem>
```

### 2. 表单审批流程

审批流程中，有些字段可编辑，有些只读：

```tsx
<MFormItem label="申请人" field="applicant" editing={false}>
  <Input />
</MFormItem>

<MFormItem label="审批意见" field="comment" editing={true}>
  <TextArea />
</MFormItem>
```

### 3. 权限控制

根据用户权限动态控制字段是否可编辑：

```tsx
const canEdit = hasPermission('user:edit');

<MFormItem label="薪资" field="salary" editing={canEdit}>
  <InputNumber />
</MFormItem>
```

## 注意事项

- `editing={false}` 时，子组件（如 `<Input />`）不会被渲染，提升性能
- `renderItem` 的优先级高于自动格式化
- `readonlyField` 指定的字段必须存在于 form values 中
- 日期格式化只支持 ISO 8601 和常见格式

## 相关组件

- [MTable](MTable.md) - 表格中也支持行内编辑
