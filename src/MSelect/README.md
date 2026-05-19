# MSelect

增强版 Select 组件，基于 Arco Design Select 封装，仿照 AntD Select 的 `fieldNames` 参数，支持自定义 options 的 value/label 字段映射。

## 特性

- ✅ 支持 `fieldNames` 自定义字段映射（对齐 AntD API）
- ✅ 完全兼容 Arco Design Select 的所有原生 Props
- ✅ 支持 `labelInValue` 模式
- ✅ TypeScript 类型安全

## 基础用法

```tsx
import { MSelect } from 'mac-arco-components';

// 标准用法（无 fieldNames）
<MSelect
  options={[
    { value: '1', label: '选项1' },
    { value: '2', label: '选项2' },
  ]}
  onChange={(value) => console.log(value)} // '1'
/>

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

## Props

继承 Arco Design `SelectProps` 的所有属性，额外扩展：

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| options | 原始数据列表 | `Record<string, any>[]` | `[]` |
| fieldNames | 自定义字段映射 | `{ value: string; label: string }` | `{ value: 'value', label: 'label' }` |

## fieldNames 行为说明

| 配置 | onChange 返回值 |
|------|----------------|
| 无 fieldNames | 与 Arco Select 原生行为一致 |
| 仅 fieldNames | `fieldNames.value` 对应字段的原始值 |
| fieldNames + labelInValue | `{ [fieldNames.value]: val, [fieldNames.label]: label }` |
| 仅 labelInValue | `{ value, label }`（Arco 原生行为） |
