import { MTableColProps } from '../interface';

export interface MTableColumnsSetProps {
  /** localStorage 存储 key */
  storageKey: string;
  /** 缓存版本号，变更时自动失效旧缓存，默认 1 */
  version?: number;
  /** 原始列定义（需 useMemo 包裹保持引用稳定） */
  columns: MTableColProps[];
  /** 额外列：不参与配置面板，但参与最终渲染排序 */
  extraColumns?: MTableColProps[];
  /** 按钮类型，默认 'default' */
  btnType?: 'default' | 'text' | 'primary';
  /** 弹出层容器 */
  getPopupContainer?: () => HTMLElement;
  /** 列变化回调（处理后的最终列） */
  onChange: (cols: MTableColProps[]) => void;
  /** 国际化覆盖 */
  locale?: Record<string, string>;
}

export interface HandlingFlattenColumnsProps {
  dataIndex: string;
  isHide: boolean;
  hideDefault: boolean;
  parent: string;
  isParent: boolean;
  fixed: string;
  preIndex: number;
}
