import { default as React } from 'react';
import { MSelectProps } from '../MSelect';


export interface MRemoteSelectProps extends MSelectProps {
  /** 选项数据（外部传入） */
  options: Record<string, any>[];
  /** 加载状态（外部传入） */
  loading?: boolean;
  /** 搜索回调（输入关键字时触发） */
  onSearch?: (keyword: string) => void;
  /** 加载更多回调（滚动到底部时触发） */
  onLoadMore?: () => void;
  /** 是否还有更多数据（控制是否触发 onLoadMore） */
  hasMore?: boolean;
  /** 搜索防抖时间（ms），默认 500 */
  debounceWait?: number;
  /** 自定义 label 渲染 */
  renderLabel?: (item: Record<string, any>) => React.ReactNode;
  /**
   * 是否开启远程搜索（输入关键字触发请求），默认 true
   * - true：每次输入关键字都会防抖触发 onSearch 回调
   * - false：走 Arco 本地 filterOption 过滤
   */
  remoteSearch?: boolean;
}
