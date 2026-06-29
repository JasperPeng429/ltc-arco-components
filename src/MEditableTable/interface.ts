import {
  PaginationProps,
  RulesProps,
  TableProps,
} from '@arco-design/web-react';
import {
  ColumnProps,
  SorterInfo,
} from '@arco-design/web-react/es/Table/interface';
import { ReactElement, ReactNode } from 'react';

export interface MEditableTableColProps extends ColumnProps {
  // === 基础属性 === 
  titleTips?: ReactElement | string; // title tooltips提示
  sortOrder?: SorterInfo['direction']; //自定义列排序
  children?: MEditableTableColProps[];
  // === 编辑相关属性 === 
  editable?: boolean; // 列是否可编辑  hideDefault?: boolean; // 是否默认隐藏
  editRules?: RulesProps[]; // 绑定该列编辑态FormItem的rules校验参数
  editRequired?: boolean; // 是否必填，将附带必填*样式
  editableFn?: (record) => boolean; // 是否可编辑函数判断
  editFormItem?: ( // 编辑态组件渲染
    value: any, // 当前值
    record: any, // 当前行的对象值
    onChange: (data: any) => void, // 自定义onChange函数，用于处理某些无法捕获的事件，如onClear
  ) => ReactNode; 
  // === 汇总相关属性 === 
  summaryRender?: (val: any, record: any) => ReactNode; // 总结栏渲染组件自定义
}

export interface MEdiatableTableProps extends TableProps {
  dataSource: any[]; // 表格数据
  isReadonly: boolean; // 只读状态，优化性能
  summaryData?: any; // 汇总数据，传入将渲染汇总行
  columns?: MEditableTableColProps[]; // 表格列
  pagination?: PaginationProps; // 自定义翻页器
  pageFieldNames?: PageFieldNames; // 自定义分页参数key，默认 { page: 'page', limit: 'limit' }
  sortFieldNames?: SortFieldNames; // 自定义排序参数key，默认 { orderBy: 'orderBy', order: 'order' }
  locale?: Record<string, string>; // 国际化配置
  onSearch?: ({ // 翻页/排序事件函数
    pageParams,
    sortParams,
  }: {
    pageParams: Record<string, number | undefined>;
    sortParams: Record<string, string | undefined>;
  }) => void;
  onSave?: (row: any) => void; // 行保存事件
  rowSelectionRender?: (  // 自定义行选择组件
    selectedRowKeys: (string | number)[],
    selectedRows: any[],
  ) => ReactNode; 
  getPopupContainer?: () => HTMLElement; // 获取弹窗挂载容器，用于列方法里的弹窗挂载
}

export interface PageFieldNames {
  page?: string;
  limit?: string;
}

export interface SortFieldNames {
  orderBy?: string;
  order?: string;
  ascValue?: string;  // 升序的值，默认 'ASC'
  descValue?: string; // 降序的值，默认 'DESC'
}
