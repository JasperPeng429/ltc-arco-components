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

export interface MTableColProps extends ColumnProps {
  // === 基础属性 ===
  titleTips?: ReactElement | string; // title tooltips提示
  sortOrder?: SorterInfo['direction']; //自定义列排序
  children?: MTableColProps[];
  // === 编辑相关属性 ===
  editable?: boolean; // 列是否可编辑  hideDefault?: boolean; // 是否默认隐藏
  editRules?: RulesProps[]; // 绑定该列编辑态FormItem的rules校验参数
  editRequired?: boolean; // 是否必填，将附带必填*样式
  editableFn?: (record) => boolean; // 是否可编辑函数判断
  editFormItem?: (
    // 编辑态组件渲染
    value: any, // 当前值
    record: any, // 当前行的对象值
    onChange: (data: any) => void, // 自定义onChange函数，用于处理某些无法捕获的事件，如onClear
  ) => ReactNode;
  // === 汇总相关属性 ===
  summaryRender?: (val: any, record: any) => ReactNode; // 总结栏渲染组件自定义
}

export interface MTableProps extends TableProps {
  dataSource: any[]; // 表格数据
  isReadonly: boolean; // 只读状态，优化性能
  summaryData?: any; // 汇总数据，传入将渲染汇总行
  columns?: MTableColProps[]; // 表格列
  pagination?: PaginationProps; // 自定义翻页器
  pageFieldNames?: PageFieldNames; // 自定义分页参数key，默认 { page: 'page', limit: 'limit' }
  sortFieldNames?: SortFieldNames; // 自定义排序参数key，默认 { orderBy: 'orderBy', order: 'order' }
  locale?: Record<string, string>; // 国际化配置
  onSearch?: ({
    // 翻页/排序事件函数
    pageParams,
    sortParams,
  }: {
    pageParams: Record<string, number | undefined>;
    sortParams: Record<string, string | undefined>;
  }) => void;
  onSave?: (row: any) => void; // 行保存事件
  /**
   * 行选择自定义动作按钮渲染
   * - 配合 rowSelection 使用，当有行被选中时会在表格上方显示操作区域
   * - selectedRowKeys: 已选中行的 key 数组
   * - selectedRows: 已选中行的完整数据数组
   *
   * 注意：
   * - rowSelection 属性继承自 Arco Design TableProps
   * - 组件内部会自动管理 selectedRowKeys 状态
   * - 默认设置 columnWidth: 60
   * - onChange 会同步触发外部传入的 onChange 回调
   */
  rowSelectActionRender?: (
    selectedRowKeys: (string | number)[],
    selectedRows: any[],
  ) => ReactNode;
  /**
   * 是否显示默认的行选择区域
   * - 默认为 true，显示已选数量、取消选择按钮和自定义操作按钮
   * - 设置为 false 时不显示默认区域，用户可以完全自定义行选择的展示方式
   */
  showDefaultRowSelection?: boolean;
  getPopupContainer?: () => HTMLElement; // 获取弹窗挂载容器，用于列方法里的弹窗挂载
}

export interface PageFieldNames {
  page?: string;
  limit?: string;
}

export interface SortFieldNames {
  orderBy?: string;
  order?: string;
  ascValue?: string; // 升序的值，默认 'ASC'
  descValue?: string; // 降序的值，默认 'DESC'
}
