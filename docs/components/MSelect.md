# MSelect - 增强版 Select

增强版 Select 组件，支持 `fieldNames` 自定义字段映射，对齐 AntD API。

## 特性

- ✅ **字段映射**：支持 `fieldNames` 自定义 value/label 字段
- ✅ **labelInValue**：支持返回完整对象而非单值
- ✅ **完全兼容**：继承 Arco Design Select 所有功能
- ✅ **TypeScript**：完整的类型定义

## 基础用法

```tsx
import { MSelect } from '@mac-arco-components/core';

// 标准用法
<MSelect
  options={[
    { value: '1', label: '选项1' },
    { value: '2', label: '选项2' },
  ]}
  onChange={(value) => console.log(value)} // '1'
/>
```

## 自定义字段映射

当后端返回的数据字段不是 `value/label` 时：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三' },
    { id: '2', name: '李四' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={(value) => console.log(value)} // '1'
/>
```

## labelInValue 模式

返回完整对象而非单值：

```tsx
<MSelect
  options={[
    { id: '1', name: '张三', email: 'zhang@example.com' },
    { id: '2', name: '李四', email: 'li@example.com' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  labelInValue
  onChange={(value) => console.log(value)}
  // 输出: { id: '1', name: '张三' }
/>
```

## 多选模式

```tsx
<MSelect
  mode="multiple"
  options={[
    { id: '1', name: '前端' },
    { id: '2', name: '后端' },
    { id: '3', name: '设计' },
  ]}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={(values) => console.log(values)} // ['1', '2']
/>
```

## 完整示例

```tsx
function UserSelect() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <MSelect
      style={{ width: 300 }}
      placeholder="请选择用户"
      options={[
        { userId: '001', userName: '张三', dept: '技术部' },
        { userId: '002', userName: '李四', dept: '产品部' },
      ]}
      fieldNames={{ value: 'userId', label: 'userName' }}
      labelInValue
      onChange={setSelectedUser}
      allowClear
    />
  );
}
```

## Props API

| 属性         | 类型                               | 默认值  | 说明                      |
| ------------ | ---------------------------------- | ------- | ------------------------- |
| options      | `Record<string, any>[]`            | `[]`    | 选项数据列表              |
| fieldNames   | `{ value: string; label: string }` | -       | 自定义字段映射            |
| value        | `any`                              | -       | 当前选中值                |
| onChange     | `(value: any) => void`             | -       | 值变化回调                |
| labelInValue | `boolean`                          | `false` | 是否返回完整对象          |
| mode         | `'multiple' \| 'tags'`             | -       | 多选/标签模式             |
| ...rest      | -                                  | -       | 继承 Arco Select 所有属性 |

## 使用场景

### 1. 对接后端数据

后端返回的字段名通常不是 `value/label`，使用 `fieldNames` 可以轻松映射：

```tsx
// 后端返回
const users = [
  { userId: '1', userName: '张三' },
  { userId: '2', userName: '李四' },
];

<MSelect
  options={users}
  fieldNames={{ value: 'userId', label: 'userName' }}
/>
```

### 2. 表单提交完整对象

需要提交完整用户信息而不只是 ID：

```tsx
<MSelect
  options={users}
  fieldNames={{ value: 'userId', label: 'userName' }}
  labelInValue
  onChange={(user) => {
    // user = { userId: '1', userName: '张三' }
    form.setFieldValue('user', user);
  }}
/>
```

### 3. 级联选择

配合其他组件实现级联选择：

```tsx
function CascadeSelect() {
  const [province, setProvince] = useState(null);
  const [cities, setCities] = useState([]);

  return (
    <>
      <MSelect
        options={provinces}
        fieldNames={{ value: 'id', label: 'name' }}
        onChange={(provinceId) => {
          setProvince(provinceId);
          // 加载城市列表
          fetchCities(provinceId).then(setCities);
        }}
      />
      <MSelect
        options={cities}
        fieldNames={{ value: 'id', label: 'name' }}
        disabled={!province}
      />
    </>
  );
}
```

## 注意事项

- `fieldNames` 只影响选项数据的字段映射，不影响 `value` 的格式
- `labelInValue` 为 `true` 时，`onChange` 返回的是完整对象
- 多选模式下，`value` 和 `onChange` 返回的都是数组

## 相关组件

- [MRemoteSelect](MRemoteSelect.md) - 远程搜索 Select
