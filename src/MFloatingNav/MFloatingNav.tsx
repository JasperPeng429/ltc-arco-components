import React, { useState, useRef, useEffect, useMemo, CSSProperties } from 'react';
import { Tooltip } from '@arco-design/web-react';
import { IconApps } from '@arco-design/web-react/icon';
import type { MFloatingNavProps, NavItem } from './interface.d';
import { useDrag } from './useDrag';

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
    buttonStyle,
    style,
    onItemClick,
  } = props;

  const [expanded, setExpanded] = useState(false);
  const [isHoveringMain, setIsHoveringMain] = useState(false);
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

  // 容器样式
  const finalContainerStyle: CSSProperties = {
    position: 'fixed',
    zIndex: 99999,
    touchAction: 'none',
    transition: isDragging ? 'none' : 'left 0.3s ease, top 0.3s ease',
    cursor: isDragging ? 'grabbing' : undefined,
    ...containerStyle,
    ...style,
  };

  // 主按钮样式
  const mainButtonBaseStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #165dff, #0fc6c2)',
    color: '#fff',
    boxShadow: isHoveringMain
      ? '0 6px 16px rgba(22, 93, 255, 0.5)'
      : '0 4px 12px rgba(22, 93, 255, 0.4)',
    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
    userSelect: 'none',
    cursor: 'pointer',
    transform: expanded
      ? 'rotate(45deg)'
      : isHoveringMain
      ? 'scale(1.05)'
      : undefined,
    opacity: position.docked ? 0.6 : 1,
    width: mainButtonSize,
    height: mainButtonSize,
    ...buttonStyle,
  };

  const mainIconStyle: CSSProperties = {
    fontSize: 28,
  };

  return (
    <div
      ref={containerRef}
      style={finalContainerStyle}
      onMouseEnter={() => position.docked && setIsHoveringMain(true)}
      onMouseLeave={() => setIsHoveringMain(false)}
    >
      {/* 子按钮 */}
      {items.map((item, index) => {
        const pos = satellitePositions[index];
        const itemSize = item.size || 52;

        const satelliteStyle: CSSProperties = {
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: itemSize,
          height: itemSize,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease, box-shadow 0.3s ease',
          pointerEvents: expanded ? 'auto' : 'none',
          userSelect: 'none',
          cursor: 'pointer',
          backgroundImage: item.logo ? `url(${item.logo})` : undefined,
          backgroundSize: '104% 104%',
          backgroundPosition: 'center',
          transform: expanded
            ? `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`
            : 'translate(-50%, -50%)',
          transitionDelay: expanded ? `${index * 50}ms` : '0ms',
          opacity: expanded ? 1 : 0,
        };

        const logoPlaceholderStyle: CSSProperties = {
          fontSize: 14,
          fontWeight: 600,
          color: '#165dff',
          lineHeight: 1,
        };

        return (
          <div
            key={item.key}
            style={satelliteStyle}
            onClick={() => handleNavClick(item)}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
            }}
          >
            {!item.logo && (
              <span style={logoPlaceholderStyle}>{item.name[0]}</span>
            )}
          </div>
        );
      })}

      {/* 主按钮 */}
      <Tooltip content={tooltipContent} position="top" disabled={isDragging}>
        <div
          style={mainButtonBaseStyle}
          onPointerDown={draggable ? handlers.onPointerDown : undefined}
          onClick={(e) => {
            e.stopPropagation();
            handleMainClick();
          }}
          onMouseEnter={() => setIsHoveringMain(true)}
          onMouseLeave={() => setIsHoveringMain(false)}
        >
          <div style={mainIconStyle}>
            {icon || <IconApps />}
          </div>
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
