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

/**
 * 判断字符串是否为有效的日期格式
 * 支持格式：
 * - ISO 8601: 2024-01-01T12:00:00.000Z
 * - ISO 8601 (无毫秒): 2024-01-01T12:00:00Z
 * - 日期+时间(秒): 2024-01-01 12:00:00
 * - 日期+时间(分): 2024-01-01 12:00
 * - 纯日期: 2024-01-01
 * @param str 待检查的字符串
 * @returns 是否为有效日期字符串
 */
export const isValidDateString = (str: string): boolean => {
  return (
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(str) ||  // ISO 带毫秒
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(str) ||         // ISO 不带毫秒
    /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(str) ||          // 空格分隔+秒
    /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(str) ||                // 空格分隔+分
    /^\d{4}-\d{2}-\d{2}$/.test(str)                               // 纯日期
  );
};
