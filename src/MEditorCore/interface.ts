import { ReactNode } from 'react';
import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor';

export interface MEditorCoreLocale {
  // wangeditor 国际化由其内部处理，此处为组件自身文案
  // 当前组件无额外文案，预留扩展
}

export interface MEditorCoreProps {
  /** 编辑器内容 HTML */
  value?: string;

  /** 变化回调（简化版：只返回 HTML 字符串，空值已自动转换为 ''） */
  onChange?: (html: string) => void;

  /** 变化回调（高级版：返回 editor 实例，可选） */
  onEditorChange?: (editor: IDomEditor) => void;

  /** editor 创建完成回调（用于获取 editor 实例引用） */
  onCreated?: (editor: IDomEditor) => void;

  /**
   * 是否可编辑，默认 true（可编辑）
   * - true: 显示工具栏，内容可编辑
   * - false: 不显示工具栏，内容只读展示
   */
  editable?: boolean;

  /** 占位提示 */
  placeholder?: string;

  /**
   * 最大高度限制
   * - 传入具体值（如 '400px' / '50vh'）：限制最大高度，超出内容滚动
   * - undefined：不限制，内容自动撑开
   *
   * 注：最小高度固定为 200px
   */
  maxHeight?: string;

  /** 字数限制 */
  maxLength?: number;

  /** 工具栏配置（完全透传 wangeditor IToolbarConfig） */
  toolbarConfig?: Partial<IToolbarConfig>;

  /** 编辑器配置（完全透传 wangeditor IEditorConfig） */
  editorConfig?: Partial<IEditorConfig>;

  /** 国际化覆盖（预留） */
  locale?: Partial<MEditorCoreLocale>;

  /** 自定义工具栏渲染（高级场景） */
  renderToolbar?: (editor: IDomEditor) => ReactNode;

  /** 额外内容渲染（如自动保存状态指示器） */
  extra?: ReactNode;

  /**
   * extra 内容的位置，默认 'bottom-right'
   * - 'bottom-right': 右下角
   * - 'bottom-left': 左下角
   * - 'top-right': 右上角
   * - 'top-left': 左上角
   */
  extraPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}
