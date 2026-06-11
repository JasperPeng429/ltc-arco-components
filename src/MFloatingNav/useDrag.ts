import { useState, useEffect, useRef, useCallback } from 'react';
import type { FloatingPosition } from './interface.d';

interface UseDragConfig {
  enabled: boolean;
  storageKey: string;
  mainButtonSize: number;
  dockThreshold: number;
  dockOffset: number;
  dragThreshold: number;
  defaultPosition?: { x: number; y: number };
}

interface UseDragOptions {
  onDragStart?: () => void;
}

interface UseDragReturn {
  position: FloatingPosition;
  isDragging: boolean;
  containerStyle: React.CSSProperties;
  handlers: {
    onPointerDown: (e: React.PointerEvent) => void;
  };
  undock: () => void;
  reDock: () => void;
}

const getDefaultPosition = (config: UseDragConfig): FloatingPosition => {
  if (config.defaultPosition) {
    return {
      x: config.defaultPosition.x,
      y: config.defaultPosition.y,
      docked: null,
    };
  }
  return {
    x: window.innerWidth - config.mainButtonSize - 32,
    y: window.innerHeight - config.mainButtonSize - 32,
    docked: null,
  };
};

const loadPosition = (config: UseDragConfig): FloatingPosition => {
  try {
    const stored = localStorage.getItem(config.storageKey);
    if (stored) {
      const parsed = JSON.parse(stored) as FloatingPosition;
      return clampPosition(parsed, config);
    }
  } catch (error) {
    console.warn('Failed to load floating nav position:', error);
  }
  return getDefaultPosition(config);
};

const savePosition = (position: FloatingPosition, storageKey: string) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(position));
  } catch (error) {
    console.warn('Failed to save floating nav position:', error);
  }
};

const clampPosition = (
  position: FloatingPosition,
  config: UseDragConfig,
): FloatingPosition => {
  const maxX = window.innerWidth - config.mainButtonSize;
  const maxY = window.innerHeight - config.mainButtonSize;
  return {
    ...position,
    x: Math.max(0, Math.min(position.x, maxX)),
    y: Math.max(0, Math.min(position.y, maxY)),
  };
};

const checkDocked = (
  x: number,
  config: UseDragConfig,
): 'left' | 'right' | null => {
  const viewportWidth = window.innerWidth;
  if (x < config.dockThreshold) return 'left';
  if (x > viewportWidth - config.mainButtonSize - config.dockThreshold)
    return 'right';
  return null;
};

export const useDrag = (
  config: UseDragConfig,
  options?: UseDragOptions,
): UseDragReturn => {
  const { onDragStart } = options || {};
  const [position, setPosition] = useState<FloatingPosition>(() =>
    loadPosition(config),
  );
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    hasMoved: false,
  });

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!config.enabled) return;

      const rect = e.currentTarget.getBoundingClientRect();
      dragStateRef.current = {
        isDragging: true,
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        hasMoved: false,
      };
    },
    [config.enabled],
  );

  useEffect(() => {
    if (!config.enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      const state = dragStateRef.current;
      if (!state.isDragging) return;

      const deltaX = Math.abs(e.clientX - state.startX);
      const deltaY = Math.abs(e.clientY - state.startY);

      if (
        !state.hasMoved &&
        (deltaX > config.dragThreshold || deltaY > config.dragThreshold)
      ) {
        state.hasMoved = true;
        setIsDragging(true);
        onDragStart?.();
      }

      if (state.hasMoved) {
        const newX = e.clientX - state.offsetX;
        const newY = e.clientY - state.offsetY;
        const clamped = clampPosition({ x: newX, y: newY, docked: null }, config);
        setPosition(clamped);
      }
    };

    const handlePointerUp = () => {
      const state = dragStateRef.current;
      if (!state.isDragging) return;

      const wasDragging = state.hasMoved;
      state.isDragging = false;
      state.hasMoved = false;

      if (wasDragging) {
        const docked = checkDocked(position.x, config);
        const finalPosition: FloatingPosition = { ...position, docked };
        setPosition(finalPosition);
        savePosition(finalPosition, config.storageKey);
      }

      setIsDragging(false);
    };

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };
  }, [position, onDragStart, config]);

  // 记录上一次视口尺寸，用于 resize 时计算锚定边距
  const viewportSizeRef = useRef({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // 窗口 resize 监听：保持按钮与最近边的距离不变
  useEffect(() => {
    const handleResize = () => {
      const prevWidth = viewportSizeRef.current.width;
      const prevHeight = viewportSizeRef.current.height;
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;

      viewportSizeRef.current = { width: newWidth, height: newHeight };

      setPosition((prev) => {
        // 水平方向：判断靠近左边还是右边，保持对应边距
        const distLeft = prev.x;
        const distRight = prevWidth - prev.x - config.mainButtonSize;
        let newX: number;
        if (distLeft <= distRight) {
          // 靠近左边，保持距左边距离不变
          newX = distLeft;
        } else {
          // 靠近右边，保持距右边距离不变
          newX = newWidth - distRight - config.mainButtonSize;
        }

        // 垂直方向：判断靠近上边还是下边，保持对应边距
        const distTop = prev.y;
        const distBottom = prevHeight - prev.y - config.mainButtonSize;
        let newY: number;
        if (distTop <= distBottom) {
          // 靠近上边，保持距上边距离不变
          newY = distTop;
        } else {
          // 靠近下边，保持距下边距离不变
          newY = newHeight - distBottom - config.mainButtonSize;
        }

        const clamped = clampPosition({ x: newX, y: newY, docked: prev.docked }, config);
        const docked = prev.docked ? checkDocked(clamped.x, config) : null;
        const newPosition = { ...clamped, docked };

        if (
          newPosition.x !== prev.x ||
          newPosition.y !== prev.y ||
          newPosition.docked !== prev.docked
        ) {
          savePosition(newPosition, config.storageKey);
          return newPosition;
        }
        return prev;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [config]);

  const undock = useCallback(() => {
    if (!position.docked) return;

    const newX =
      position.docked === 'left'
        ? config.dockOffset
        : window.innerWidth - config.mainButtonSize - config.dockOffset;
    const newPosition: FloatingPosition = {
      x: newX,
      y: position.y,
      docked: null,
    };

    setPosition(newPosition);
    savePosition(newPosition, config.storageKey);
  }, [position, config]);

  const reDock = useCallback(() => {
    const viewportWidth = window.innerWidth;
    const isCloserToLeft = position.x < viewportWidth / 2;

    const newPosition: FloatingPosition = {
      x: position.x,
      y: position.y,
      docked: isCloserToLeft ? 'left' : 'right',
    };

    setPosition(newPosition);
    savePosition(newPosition, config.storageKey);
  }, [position, config.storageKey]);

  const containerStyle: React.CSSProperties = {
    left:
      position.docked === 'left'
        ? -config.mainButtonSize / 2
        : position.x,
    top: position.y,
    ...(position.docked === 'right' && {
      left: window.innerWidth - config.mainButtonSize / 2,
    }),
  };

  return {
    position,
    isDragging,
    containerStyle,
    handlers: {
      onPointerDown: handlePointerDown,
    },
    undock,
    reDock,
  };
};
