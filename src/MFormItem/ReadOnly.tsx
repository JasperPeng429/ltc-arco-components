import classNames from 'classnames';
import { isArray, isEmpty, isNil, isNumber, isString } from 'lodash';
import { ReactNode, memo } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { buildShowNumber, isValidDateString } from './_utils';
import { ReadOnlyWrapper } from './styles';
import type { ReadOnlyProps } from './interface';

// 初始化 dayjs utc 插件（避免重复 extend）
if (!(dayjs as any).prototype.utc) {
  dayjs.extend(utc);
}

const ReadOnly = ({
  value,
  valueEnum,
  targetName,
  prefix,
  suffix,
  isFakeField,
}: ReadOnlyProps) => {
  // 处理 targetName：如果指定了 targetName 且 value 是对象，取对象的 targetName 字段
  const data = targetName && value ? value[targetName] : value;

  return (
    <ReadOnlyWrapper>
      {prefix && <span style={{ marginRight: 4 }}>{prefix}</span>}
      {/* 空值判断：nil 或空字符串显示 "--"，假字段不进行空判断 */}
      {!isFakeField && (isNil(data) || data === '') ? (
        <span className="empty-value">--</span>
      ) : valueEnum ? (
        // 枚举映射：支持单值和数组
        isArray(data) ? (
          data.map((d) => valueEnum[d]).join(',')
        ) : (
          valueEnum[data]
        )
      ) : isNumber(data) ? (
        // 数字格式化：千分位
        buildShowNumber(data)
      ) : isArray(data) ? (
        // 数组拼接
        data.map((i) => i).join(',')
      ) : isString(data) &&
        data.includes('-') &&
        isValidDateString(data) &&
        dayjs(data).isValid() ? (
        // 日期格式化：ISO 字符串转 UTC 格式
        dayjs(data).utc().format('YYYY-MM-DD HH:mm:ss')
      ) : (
        // 其他类型：直接显示
        data
      )}
      {suffix && <span style={{ marginLeft: 4 }}>{suffix}</span>}
    </ReadOnlyWrapper>
  );
};

export default memo(ReadOnly);
