import { isEmpty } from 'lodash';
import { HandlingFlattenColumnsProps } from './interface';
import { MTableColProps } from '../interface';

/** 判断暂存列与当前传入列是否相等 */
export const isColumnsEqual = (
  storageCols: HandlingFlattenColumnsProps[],
  originCols: MTableColProps[],
) => {
  if (storageCols.length !== originCols.length) return false;

  return storageCols.every((storageCol) => {
    const originCol = originCols.find(
      (col) => col.dataIndex === storageCol.dataIndex,
    );
    if (!originCol) return false;
    if (originCol.hideDefault !== storageCol.hideDefault) return false;
    return true;
  });
};

/** 构建处理中数据 */
export const buildHandlingData = (
  data: MTableColProps,
): HandlingFlattenColumnsProps => {
  return {
    dataIndex: data.dataIndex,
    isHide: data.isHide ?? data.hideDefault,
    hideDefault: data.hideDefault,
    parent: data.parent,
    isParent: data.isParent,
    fixed: data.fixed,
    preIndex: data.preIndex,
  };
};

/** 按 fixed 排序 */
export const sortByFixed = (columns: MTableColProps[]) => {
  const leftColumns = columns.filter((i) => i.fixed === 'left');
  const middleColumns = columns.filter((i) => isEmpty(i.fixed));
  const rightColumns = columns.filter((i) => i.fixed === 'right');
  return [...leftColumns, ...middleColumns, ...rightColumns];
};

/** 将 columns 打平为单层数组 */
export const flattenColumnsData = (columns: MTableColProps[]) => {
  const res: MTableColProps[] = [];
  columns?.forEach((col) => {
    if (col.children) {
      const { children, ...restCol } = col;
      res.push({ isParent: true, ...restCol } as any);
      children.forEach((i) => {
        res.push({ ...i, parent: col.dataIndex } as any);
      });
    } else {
      res.push(col);
    }
  });
  return res;
};

/**
 * 将展平的列回归嵌套结构
 * @param handlingCols 处理中的列对象
 * @param originFlattenColumns 原始展平列
 * @param extraFlattenColumns 额外展平列
 * @returns currentCols 列配置里的列; currentShowCols 最终在表格显示的列
 */
export const unFlattenColumnsData = (
  handlingCols: HandlingFlattenColumnsProps[],
  originFlattenColumns: MTableColProps[],
  extraFlattenColumns: MTableColProps[],
): {
  currentCols: MTableColProps[];
  currentShowCols: MTableColProps[];
} => {
  const currentCols: MTableColProps[] = [];
  const currentShowCols: MTableColProps[] = [];

  const pushToParentFn = (target: any, current: any) => {
    if (!target) return;
    if (target.children) {
      target.children.push(current);
    } else {
      target.children = [current];
    }
  };

  handlingCols?.forEach((item) => {
    const currentCol = originFlattenColumns.find(
      (col) => col.dataIndex === item.dataIndex,
    );
    const current = { ...currentCol, ...item };

    if ((current as any).parent) {
      const target = currentCols.find(
        (i) => i.dataIndex === (current as any).parent,
      );
      pushToParentFn(target, current);
      if (!(current as any).isHide) {
        const showTarget = currentShowCols.find(
          (i) => i.dataIndex === (current as any).parent,
        );
        pushToParentFn(showTarget, { ...current });
      }
    } else {
      currentCols.push(current as any);
      if (!(current as any).isHide) {
        currentShowCols.push({ ...current } as any);
      }
    }
  });

  const finalCols = sortByFixed(currentCols);
  const finalShowCols = sortByFixed([
    ...currentShowCols,
    ...(extraFlattenColumns || []),
  ]);

  return { currentCols: finalCols, currentShowCols: finalShowCols };
};
