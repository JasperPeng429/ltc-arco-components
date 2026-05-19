import { SelectProps } from '@arco-design/web-react';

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
declare const _default: import('react').MemoExoticComponent<({ options, fieldNames, value, onChange, ...rest }: MSelectProps) => import("react/jsx-runtime").JSX.Element>;
export default _default;
//# sourceMappingURL=MSelect.d.ts.map