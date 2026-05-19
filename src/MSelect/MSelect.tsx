/**
 * @description: 增强版 Select 组件，基于 Arco Design Select 封装
 * 仿照 AntD Select 的 fieldNames 参数，支持自定义 options 的 value/label 字段映射
 *
 * fieldNames 行为说明：
 * - 只传 fieldNames：onChange 抛出 fieldNames.value 对应字段的原始值
 * - fieldNames + labelInValue：onChange 抛出 { [fieldNames.value]: val, [fieldNames.label]: label }
 * - 只传 labelInValue：onChange 抛出 { value, label }（Arco 原生行为）
 * - 都不传：与 Arco Select 原生行为完全一致
 */
import { Select, SelectProps } from '@arco-design/web-react';
import { useMemoizedFn } from 'ahooks';
import { isArray, isNil } from 'lodash';
import { memo, useMemo } from 'react';

type FieldNames = {
  value: string;
  label: string;
};

export interface MSelectProps extends Omit<SelectProps, 'options'> {
  /** 原始数据列表，字段名由 fieldNames 决定 */
  options?: Record<string, any>[];
  /** 自定义 options 的 value/label 字段映射，对齐 AntD fieldNames */
  fieldNames?: FieldNames;
  value?: any;
  onChange?: (value: any) => void;
}

const DEFAULT_FIELD_NAMES: FieldNames = { value: 'value', label: 'label' };

const MSelect = ({
  options = [],
  fieldNames,
  value,
  onChange,
  ...rest
}: MSelectProps) => {
  const valueField = fieldNames?.value ?? DEFAULT_FIELD_NAMES.value;
  const labelField = fieldNames?.label ?? DEFAULT_FIELD_NAMES.label;

  // 将原始 options 转换为 Arco Select 需要的 { value, label } 格式
  const normalizedOptions = useMemo(() => {
    if (!fieldNames) return options as SelectProps['options'];
    return options.map((item) => ({
      value: item[valueField],
      label: item[labelField],
      extra: item,
    }));
  }, [options, valueField, labelField, fieldNames]);

  // 将外部传入的 value 转换为 Select 可显示的格式
  const normalizedValue = useMemo(() => {
    if (isNil(value)) return value;
    if (!fieldNames) return value;

    if (rest.labelInValue) {
      // labelInValue 模式：将 { [fieldNames.value]: val, [fieldNames.label]: label } 转为 { value, label }
      if (isArray(value)) {
        return value.map((item) => ({
          value: item[valueField],
          label: item[labelField],
        }));
      }
      return { value: value[valueField], label: value[labelField] };
    }

    // 非 labelInValue：value 就是原始值，直接透传
    return value;
  }, [value, fieldNames, valueField, labelField, rest.labelInValue, rest.mode]);

  const handleChange = useMemoizedFn((val, option) => {
    if (!onChange) return;
    if (!fieldNames) {
      // 没有 fieldNames，原生行为
      onChange(val);
      return;
    }

    const isMultiple = rest.mode === 'multiple' || rest.mode === 'tags';
    // option 存在 [undefined] 的异常情况
    const isOptionInvalid = isArray(option) && option.every((opt) => isNil(opt));

    if (rest.labelInValue) {
      // fieldNames + labelInValue：抛出 { [fieldNames.value]: val, [fieldNames.label]: label }
      if (isOptionInvalid) {
        // 兜底：从 val 中取字段
        const result = isMultiple
          ? (val as any[]).map((item) => ({
              [valueField]: item.value,
              [labelField]: item.label,
            }))
          : { [valueField]: (val as any).value, [labelField]: (val as any).label };
        onChange(result);
      } else {
        const result = isMultiple
          ? (option as any[])?.map((item) => ({
              [valueField]: item.value,
              [labelField]: item.label,
            }))
          : { [valueField]: (option as any)?.value, [labelField]: (option as any)?.label };
        onChange(result);
      }
    } else {
      // 只传 fieldNames：直接抛出 fieldNames.value 对应的原始值
      onChange(val);
    }
  });

  return (
    <Select
      options={normalizedOptions}
      {...rest}
      value={normalizedValue}
      onChange={handleChange}
    />
  );
};

export default memo(MSelect);
