import { default as React } from 'react';
import { MSelectProps } from '../MSelect';


export interface PaginationConfig {
  /** 每页条数，默认 50 */
  pageSize?: number;
  /** 初始页码，默认 1 */
  initialPage?: number;
  /** 页码参数名，默认 'page' */
  pageKey?: string;
  /** 每页条数参数名，默认 'pageSize' */
  pageSizeKey?: string;
}

export interface MRemoteSelectProps extends MSelectProps {
  /**
   * 远程请求方法（由外部传入）
   * - 接收搜索关键字和分页参数
   * - 返回 options 数组
   */
  request: (params: {
    keyword: string;
    page: number;
    pageSize: number;
  }) => Promise<Record<string, any>[]>;
  /**
   * 是否开启远程搜索（输入关键字触发请求），默认 true
   * - true：每次输入关键字都会防抖触发远程搜索
   * - false：首次加载全部数据，走本地 filterOption 过滤
   */
  remoteSearch?: boolean;
  /** 分页配置，传 true 使用默认配置，传对象自定义配置，默认 false 不分页 */
  pagination?: boolean | PaginationConfig;
  /** useRequest 的 cacheKey，用于请求缓存 */
  cacheKey?: string;
  /** 搜索防抖时间（ms），默认 500 */
  debounceWait?: number;
  /** 自定义 label 渲染 */
  renderLabel?: (item: Record<string, any>) => React.ReactNode;
}
