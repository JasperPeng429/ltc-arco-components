import React, { useState, useRef, useEffect, useMemo } from 'react';
import styled, { css } from 'styled-components';
import { Tooltip } from '@arco-design/web-react';
import { IconApps } from '@arco-design/web-react/icon';
import type { MFloatingNavProps, NavItem } from './interface.d';
import { useDrag } from './useDrag';

// 内置移动端检测
const getIsMobile = () => {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
};

// ========== Styled Components ==========

const Container = styled.div<{ $isDragging: boolean }>`
  position: fixed;
  z-index: 99999;
  touch-action: none;
  transition: ${({ $isDragging }) =>
    $isDragging ? 'none' : 'left 0.3s ease, top 0.3s ease'};
  cursor: ${({ $isDragging }) => ($isDragging ? 'grabbing' : 'default')};
`;

const MainButton = styled.div<{
  $size: number;
  $expanded: boolean;
  $docked: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #165dff, #0fc6c2);
  color: #fff;
  box-shadow: 0 4px 12px rgba(22, 93, 255, 0.4);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease, opacity 0.3s ease;
  user-select: none;
  cursor: pointer;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  opacity: ${({ $docked }) => ($docked ? 0.6 : 1)};
  transform: ${({ $expanded }) => ($expanded ? 'rotate(45deg)' : 'none')};

  &:hover {
    box-shadow: 0 6px 16px rgba(22, 93, 255, 0.5);
    ${({ $expanded }) =>
      !$expanded &&
      css`
        transform: scale(1.05);
      `}
  }
`;

const MainIcon = styled.div`
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SatelliteButton = styled.div<{
  $size: number;
  $expanded: boolean;
  $offsetX: number;
  $offsetY: number;
  $delay: number;
  $logo?: string;
}>`
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.3s ease, box-shadow 0.3s ease;
  pointer-events: ${({ $expanded }) => ($expanded ? 'auto' : 'none')};
  user-select: none;
  cursor: pointer;
  background-image: ${({ $logo }) => ($logo ? `url(${$logo})` : 'none')};
  background-size: 104% 104%;
  background-position: center;
  transform: ${({ $expanded, $offsetX, $offsetY }) =>
    $expanded
      ? `translate(calc(-50% + ${$offsetX}px), calc(-50% + ${$offsetY}px))`
      : 'translate(-50%, -50%)'};
  transition-delay: ${({ $expanded, $delay }) =>
    $expanded ? `${$delay}ms` : '0ms'};
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
`;

const LogoPlaceholder = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #165dff;
  line-height: 1;
`;

// ========== Component ==========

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
    // 点击 iframe 时主窗口失焦，通过 blur 事件收起
    const handleWindowBlur = () => {
      setExpanded(false);
      if (wasDockedRef.current) {
        reDock();
        wasDockedRef.current = false;
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('click', handleClickOutside);
    }, 0);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleClickOutside);
      window.removeEventListener('blur', handleWindowBlur);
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

  return (
    <Container
      ref={containerRef}
      $isDragging={isDragging}
      style={{ ...containerStyle, ...style }}
    >
      {/* 子按钮 */}
      {items.map((item, index) => {
        const pos = satellitePositions[index];
        const itemSize = item.size || 52;

        return (
          <SatelliteButton
            key={item.key}
            $size={itemSize}
            $expanded={expanded}
            $offsetX={pos.x}
            $offsetY={pos.y}
            $delay={index * 50}
            $logo={item.logo}
            onClick={() => handleNavClick(item)}
          >
            {!item.logo && (
              <LogoPlaceholder>{item.name[0]}</LogoPlaceholder>
            )}
          </SatelliteButton>
        );
      })}

      {/* 主按钮 */}
      <Tooltip content={tooltipContent} position="top" disabled={isDragging}>
        <MainButton
          $size={mainButtonSize}
          $expanded={expanded}
          $docked={!!position.docked}
          style={buttonStyle}
          onPointerDown={draggable ? handlers.onPointerDown : undefined}
          onClick={(e) => {
            e.stopPropagation();
            handleMainClick();
          }}
        >
          <MainIcon>
            {icon || <IconApps />}
          </MainIcon>
        </MainButton>
      </Tooltip>
    </Container>
  );
};

const MFloatingNav: React.FC<MFloatingNavProps> = (props) => {
  const { hideOnMobile = true } = props;
  if (hideOnMobile && getIsMobile()) return null;
  return <MFloatingNavInner {...props} />;
};

export default MFloatingNav;
