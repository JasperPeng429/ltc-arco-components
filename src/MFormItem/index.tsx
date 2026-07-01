import { Form } from '@arco-design/web-react';
import { ReactNode, memo } from 'react';
import { isNil } from 'lodash';
import ReadOnly from './ReadOnly';
import type { MFormItemProps } from './interface';

const FormItem = Form.Item;

const MFormItem = ({
  editing = true,
  valueEnum,
  renderItem,
  readonlyField,
  readonly,
  ...rest
}: MFormItemProps) => {
  return (
    <FormItem
      formatter={(value) => {
        // 清理空值：nil、空字符串、空数组转为 undefined
        return isNil(value) || value === '' || JSON.stringify(value) === '[]'
          ? undefined
          : value;
      }}
      {...rest}
    >
      {editing ? (
        // 编辑态：渲染 children（表单控件）
        rest.children
      ) : renderItem ? (
        // 只读态 + 自定义渲染：使用 renderItem
        <FormItem noStyle shouldUpdate>
          {(values, { getFieldValue }) => {
            // 兼容嵌套字段（如 'user.name'），使用 getFieldValue
            const value = rest.field?.toString().includes('.')
              ? getFieldValue(rest.field)
              : values[rest.field as string];

            // 处理 targetName：从对象中取目标字段
            const curValue = readonly?.targetName
              ? value[readonly.targetName]
              : value;

            // 已内置 renderItem 的空值处理
            return isNil(curValue) && !readonly?.isFakeField ? (
              <span style={{ color: '#86909c' }}>--</span>
            ) : (
              renderItem(curValue, values)
            );
          }}
        </FormItem>
      ) : readonlyField ? (
        // 只读态 + 显示不同字段：从 readonlyField 取值
        <FormItem noStyle shouldUpdate>
          {(values) => {
            const curValue = values[readonlyField];
            return (
              <ReadOnly
                value={curValue}
                valueEnum={valueEnum}
                targetName={readonly?.targetName}
                prefix={readonly?.prefix}
                suffix={readonly?.suffix}
                isFakeField={readonly?.isFakeField}
              />
            );
          }}
        </FormItem>
      ) : (
        // 只读态 + 默认渲染：使用 ReadOnly 组件
        <ReadOnly
          valueEnum={valueEnum}
          targetName={readonly?.targetName}
          prefix={readonly?.prefix}
          suffix={readonly?.suffix}
          isFakeField={readonly?.isFakeField}
        />
      )}
    </FormItem>
  );
};

export default memo(MFormItem);
