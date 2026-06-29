import { Form, Input, Tooltip } from '@arco-design/web-react';
import {
  memo,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { EditableContext } from './EditableRow';
import { useMemoizedFn } from 'ahooks';
import { debounce, isEqual, isNil, isNumber } from 'lodash';
import {
  InnerFormItemGlobalStyle,
  INNER_FORM_ITEM_CLS,
  requireInfoIconStyle,
} from '../styles';
import { IconInfoCircle } from '@arco-design/web-react/icon';
import { defaultLocale } from '../locale';

const EditableCell = (props) => {
  const { children, className, rowData, column, onHandleSave, locale } = props;
  const { getForm } = useContext(EditableContext);
  const t = { ...defaultLocale, ...locale };

  useEffect(() => {
    getForm()?.setFieldValue(column.dataIndex, rowData[column.dataIndex]);
  }, [rowData[column.dataIndex]]);

  const cellValueChangeHandler = useMemoizedFn(async () => {
    getForm()?.validate([column.dataIndex], (errors, values) => {
      if (!errors || !errors[column.dataIndex]) {
        if (isEqual(rowData[column.dataIndex], values[column.dataIndex]))
          return;
        rowData[column.dataIndex] = values[column.dataIndex];
        onHandleSave && onHandleSave({ row: rowData, values: values });
      }
    });
  });

  if (column.editable || (column.editableFn && column.editableFn(rowData))) {
    return (
      <>
        <InnerFormItemGlobalStyle />
        <Form.Item
          style={{ margin: 0 }}
          // 占位显示必填图标
          label={<></>}
          labelCol={{ span: 0 }}
          wrapperCol={{ span: 24 }}
          className={INNER_FORM_ITEM_CLS}
          initialValue={rowData[column.dataIndex]}
          field={column.dataIndex}
          rules={[
            ...(column.editRules ?? []),
            column.editRequired
              ? {
                  required: true,
                  message: (
                    <Tooltip content={t['meditableTable.editableCell.required']}>
                      <IconInfoCircle style={requireInfoIconStyle} />
                    </Tooltip>
                  ),
                }
              : {},
          ]}
          onBlurCapture={(e) => {
            cellValueChangeHandler();
          }}
          formatter={(values) => {
            if (
              isNil(values) ||
              values === '' ||
              JSON.stringify(values) === '[]'
            ) {
              // 空值处理
              return undefined;
            } else {
              return values;
            }
          }}
        >
          {column.editFormItem ? (
            // (value: 当前值, record: 当前行对象, onChange: (data) => void)
            column.editFormItem(rowData[column.dataIndex], rowData, (data) => {
              getForm()?.setFieldValue(column.dataIndex, data);
              cellValueChangeHandler();
            })
          ) : (
            <Input placeholder={t['meditableTable.editableCell.placeholder']} />
          )}
        </Form.Item>
      </>
    );
  }

  return (
    <div className={column.editable ? `editable-cell ${className}` : className}>
      {children}
    </div>
  );
};

export default memo(EditableCell);
