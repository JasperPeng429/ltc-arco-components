import React from 'react';

export interface NavItem {
  key: string;
  name: string;
  logo: string;
  url: string;
  size?: number;
}

export interface FloatingPosition {
  x: number;
  y: number;
  docked: 'left' | 'right' | null;
}

export interface MFloatingNavProps {
  /** 导航项列表（必传） */
  items: NavItem[];

  /** localStorage 存储 key，默认 'floating_nav_position' */
  storageKey?: string;

  /** 初始位置，默认右下角 */
  defaultPosition?: { x: number; y: number };

  /** 是否启用拖拽，默认 true */
  draggable?: boolean;

  /** 轨道半径，默认 80 */
  orbitRadius?: number;

  /** 主按钮尺寸，默认 64 */
  mainButtonSize?: number;

  /** 主按钮图标，默认 IconApps */
  icon?: React.ReactNode;

  /** 子按钮展开扇形角度（单侧），默认 60 */
  satelliteSpread?: number;

  /** 贴边阈值，默认 40 */
  dockThreshold?: number;

  /** 贴边恢复距离，默认 20 */
  dockOffset?: number;

  /** 拖拽阈值，默认 5 */
  dragThreshold?: number;

  /** Tooltip 文案，默认 "快捷切换应用" */
  tooltipContent?: string | React.ReactNode;

  /** 自定义主按钮类名 */
  buttonClassName?: string;

  /** 自定义主按钮样式 */
  buttonStyle?: React.CSSProperties;

  /** 自定义容器类名 */
  className?: string;

  /** 自定义容器样式 */
  style?: React.CSSProperties;

  /** 点击子按钮的回调，默认 window.open(url, '_blank') */
  onItemClick?: (item: NavItem) => void;

  /** 移动端是否隐藏，默认 true */
  hideOnMobile?: boolean;
}
