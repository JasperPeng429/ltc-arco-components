import { ReactNode } from 'react';
import { FormItemProps } from '@arco-design/web-react';

/**
 * 只读态额外配置
 */
export interface ReadOnlyConfig {
  /** 对象类型的目标字段名，展示 value[targetName] */
  targetName?: string;
  /** 前缀 */
  prefix?: string | ReactNode;
  /** 后缀 */
  suffix?: string | ReactNode;
  /** 是否为假字段（不进行空值判断） */
  isFakeField?: boolean;
}

/**
 * MFormItem 组件 Props
 */
export interface MFormItemProps extends FormItemProps {
  /** 是否编辑态，默认 true（编辑态） */
  editing?: boolean;
  /** 枚举映射表，只读时根据值查找对应文本 */
  valueEnum?: Record<string | number, string>;
  /** 自定义只读渲染 value=当前字段值, values=整个表单值 */
  renderItem?: (value: any, values: Record<string, any>) => ReactNode;
  /** 只读时显示的字段名（与编辑字段不同时使用） */
  readonlyField?: string;
  /** 只读态额外配置（低频） */
  readonly?: ReadOnlyConfig;
}

/**
 * ReadOnly 组件 Props（内部使用）
 */
export interface ReadOnlyProps {
  value?: any;
  valueEnum?: Record<string | number, string>;
  targetName?: string;
  prefix?: string | ReactNode;
  suffix?: string | ReactNode;
  isFakeField?: boolean;
}
