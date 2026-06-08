import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Tooltip } from '@arco-design/web-react';
import { IconApps } from '@arco-design/web-react/icon';
import type { MFloatingNavProps, NavItem } from './interface.d';
import { useDrag } from './useDrag';
import styles from './index.module.less';

// 内置移动端检测
const getIsMobile = () => {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
};

const MFloatingNavInner: React.FC<MFloatingNavProps> = (props) => {
  const {
    items,
    storageKey = 'floating_nav_position',
    defaultPosition,
    draggable = true,
    orbitRadius = 80,
    mainButtonSize = 64,
    icon,
    satelliteSpread = 60,
    dockThreshold = 40,
    dockOffset = 20,
    dragThreshold = 5,
    tooltipContent = '快捷切换应用',
    buttonClassName,
    buttonStyle,
    className,
    style,
    onItemClick,
  } = props;

  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const justDraggedRef = useRef(false);
  const wasDockedRef = useRef(false);

  const { position, isDragging, containerStyle, handlers, undock, reDock } =
    useDrag(
      {
        enabled: draggable,
        storageKey,
        mainButtonSize,
        dockThreshold,
        dockOffset,
        dragThreshold,
        defaultPosition,
      },
      {
        onDragStart: () => {
          setExpanded(false);
          justDraggedRef.current = true;
        },
      },
    );

  // 点击外部关闭
  useEffect(() => {
    if (!expanded) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
        if (wasDockedRef.current) {
          reDock();
          wasDockedRef.current = false;
        }
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('click', handleClickOutside);
    }, 0);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [expanded, reDock]);

  const handleMainClick = () => {
    if (justDraggedRef.current) {
      justDraggedRef.current = false;
      return;
    }

    if (position.docked) {
      undock();
      wasDockedRef.current = true;
      setExpanded(true);
    } else {
      setExpanded((prev) => !prev);
    }
  };

  const handleNavClick = (item: NavItem) => {
    if (onItemClick) {
      onItemClick(item);
    } else {
      window.open(item.url, '_blank');
    }
  };

  // 动态计算子按钮方向
  const satellitePositions = useMemo(() => {
    const centerX = position.x + mainButtonSize / 2;
    const centerY = position.y + mainButtonSize / 2;
    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;

    const baseAngle = Math.atan2(
      viewportCenterY - centerY,
      viewportCenterX - centerX,
    );

    return items.map((_, index) => {
      const totalItems = items.length;
      const spreadRange = (satelliteSpread * Math.PI) / 180;
      const startAngle = baseAngle - spreadRange / 2;
      const angle = startAngle + (spreadRange / (totalItems - 1)) * index;

      const x = orbitRadius * Math.cos(angle);
      const y = orbitRadius * Math.sin(angle);

      return { x, y };
    });
  }, [position.x, position.y, items.length, satelliteSpread, orbitRadius, mainButtonSize]);

  const containerClasses = [
    styles.container,
    isDragging && styles.dragging,
    position.docked && styles.docked,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mainButtonClasses = [
    styles.mainButton,
    expanded && styles.mainButtonActive,
    buttonClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={containerClasses}
      ref={containerRef}
      style={{ ...containerStyle, ...style }}
    >
      {/* 子按钮 */}
      {items.map((item, index) => {
        const pos = satellitePositions[index];
        const itemSize = item.size || 52;

        return (
          <div
            key={item.key}
            className={`${styles.satellite} ${
              expanded ? styles.satelliteExpanded : ''
            }`}
            style={{
              width: itemSize,
              height: itemSize,
              backgroundImage: item.logo ? `url(${item.logo})` : undefined,
              backgroundSize: '104% 104%',
              backgroundPosition: 'center',
              transform: expanded
                ? `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`
                : 'translate(-50%, -50%)',
              transitionDelay: expanded ? `${index * 50}ms` : '0ms',
              opacity: expanded ? 1 : 0,
            }}
            onClick={() => handleNavClick(item)}
          >
            {!item.logo && (
              <span className={styles.logoPlaceholder}>{item.name[0]}</span>
            )}
          </div>
        );
      })}

      {/* 主按钮 */}
      <Tooltip content={tooltipContent} position="top" disabled={isDragging}>
        <div
          className={mainButtonClasses}
          style={{ width: mainButtonSize, height: mainButtonSize, ...buttonStyle }}
          onPointerDown={draggable ? handlers.onPointerDown : undefined}
          onClick={(e) => {
            e.stopPropagation();
            handleMainClick();
          }}
        >
          {icon || <IconApps className={styles.mainIcon} />}
        </div>
      </Tooltip>
    </div>
  );
};

const MFloatingNav: React.FC<MFloatingNavProps> = (props) => {
  const { hideOnMobile = true } = props;
  if (hideOnMobile && getIsMobile()) return null;
  return <MFloatingNavInner {...props} />;
};

export default MFloatingNav;
