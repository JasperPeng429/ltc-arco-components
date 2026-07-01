import { isNil } from 'lodash';

/**
 * 格式化数字显示，添加千分位分隔符
 * @param value 数字值
 * @param fixed2 是否保留两位小数
 * @returns 格式化后的字符串，nil 值返回 '#NA'
 */
export const buildShowNumber = (value: number, fixed2?: boolean): string => {
  if (isNil(value)) return '#NA';
  if (fixed2) return Number(value?.toFixed(2)).toLocaleString();
  return Math.floor(value).toLocaleString();
};
