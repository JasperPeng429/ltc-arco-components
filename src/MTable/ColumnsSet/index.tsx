import { Button, Checkbox, Dropdown, Tooltip } from '@arco-design/web-react';
import { memo, useEffect, useMemo, useState } from 'react';
import {
  IconCaretDown,
  IconClose,
  IconDragDotVertical,
  IconList,
  IconToBottom,
  IconToTop,
} from '@arco-design/web-react/icon';
import { useMemoizedFn } from 'ahooks';
import {
  arrayMove,
  SortableContainer,
  SortableElement,
  SortableHandle,
} from 'react-sortable-hoc';
import { isEmpty, isString } from 'lodash';
import { MTableColProps } from '../interface';
import {
  MTableColumnsSetProps,
  HandlingFlattenColumnsProps,
} from './interface';
import { defaultLocale } from './locale';
import {
  buildHandlingData,
  flattenColumnsData,
  isColumnsEqual,
  unFlattenColumnsData,
} from './_utils';
import {
  DropListWrapper,
  FixedGroupTitle,
  OptionsGroupContent,
  DragHandle as DragHandleStyled,
  DragItem,
} from './styles';

const MTableColumnsSet = ({
  storageKey,
  version = 1,
  columns,
  extraColumns,
  showIndexColumn = true,
  indexColumnProps,
  btnType = 'default',
  getPopupContainer,
  onChange,
  locale,
}: MTableColumnsSetProps) => {
  const currentTableKey = `${storageKey}_V${version}`;
  const t: Record<string, string> = { ...defaultLocale, ...locale };
  const [indeterminate, setIndeterminate] = useState(true);
  const [checkAll, setCheckAll] = useState(false);
  const [value, setValue] = useState<string[]>([]);
  const [currentColumns, setCurrentColumns] = useState<
    MTableColProps[]
  >([]);
  const [currentHandlingColumns, setCurrentHandlingColumns] = useState<
    HandlingFlattenColumnsProps[]
  >([]);

  // 默认序号列
  const defaultKeyColumn: MTableColProps = {
    title: t['columnsSet.serialNumber'],
    dataIndex: 'key',
    fixed: 'left',
    align: 'center',
    width: 68,
    render(col) {
      return <span style={{ fontWeight: 500 }}>{col}</span>;
    },
    ...indexColumnProps,
  };

  // 原始打平列
  const originFlattenColumns = useMemo(() => {
    const base = showIndexColumn ? [defaultKeyColumn, ...columns] : columns;
    return flattenColumnsData(base);
  }, [columns, showIndexColumn]);

  // 额外打平列
  const extraFlattenColumns = useMemo(() => {
    return flattenColumnsData(extraColumns);
  }, [extraColumns]);

  useEffect(() => {
    handleInit(currentTableKey);
  }, [currentTableKey, originFlattenColumns, extraColumns]);

  const handleInit = useMemoizedFn((tableKey: string) => {
    if (!tableKey) return;
    const curStorageCols = localStorage.getItem(tableKey);
    if (curStorageCols) {
      const storageCols = JSON.parse(curStorageCols);
      if (isColumnsEqual(storageCols, originFlattenColumns)) {
        handleSave(storageCols);
      } else {
        handleOriginColsChange(storageCols);
      }
    } else {
      const cols = originFlattenColumns.map((col) => buildHandlingData(col));
      handleSave(cols);
    }
  });

  const handleOriginColsChange = useMemoizedFn((storageCols) => {
    const newHandlingColumns = originFlattenColumns.map((col) => {
      const prevCol = storageCols.find(
        (item) =>
          item.dataIndex === col.dataIndex &&
          item.parent === col.parent &&
          item.fixed === col.fixed &&
          item.hideDefault === col.hideDefault,
      );
      return prevCol ? prevCol : buildHandlingData(col);
    });
    handleSave(newHandlingColumns);
  });

  const handleUpdate = useMemoizedFn((data: string[]) => {
    const curHandlingColumns = currentHandlingColumns.map((item) => ({
      ...item,
      isHide: !(data.includes(item.dataIndex) || item.isParent),
    }));
    handleSave(curHandlingColumns);
  });

  const handleSave = useMemoizedFn((cols: HandlingFlattenColumnsProps[]) => {
    const { currentCols, currentShowCols } = unFlattenColumnsData(
      cols,
      originFlattenColumns,
      extraFlattenColumns,
    );
    onChange(currentShowCols);

    const currentShowHandlingCols = cols
      .filter((col) => !col.isHide)
      .map((i) => i.dataIndex);

    setIndeterminate(
      !!(
        currentShowHandlingCols.length &&
        currentShowHandlingCols.length !== originFlattenColumns.length
      ),
    );
    setCheckAll(currentShowHandlingCols.length === originFlattenColumns.length);
    setValue(currentShowHandlingCols);
    localStorage.setItem(currentTableKey, JSON.stringify(cols));
    setCurrentHandlingColumns(cols);
    setCurrentColumns(currentCols);
  });

  const handleChange = useMemoizedFn((checkList) => {
    handleUpdate(checkList);
  });

  const handleChangeAll = useMemoizedFn((checked) => {
    if (checked) {
      const currentKeys = originFlattenColumns.map((i) => i.dataIndex);
      handleUpdate(currentKeys);
    } else {
      const currentKeys = originFlattenColumns
        ?.filter((col: any) => col.disableHide)
        ?.map((item) => item.dataIndex);
      handleUpdate(currentKeys);
    }
  });

  const handleSortEnd = useMemoizedFn((sort) => {
    if (isString(sort.collection) && sort.collection.includes('parent-')) {
      const parentColumns = currentColumns.find(
        (col) => col.dataIndex === sort.collection,
      );
      const targetMoveRes = arrayMove(
        parentColumns.children,
        sort.oldIndex,
        sort.newIndex,
      );
      parentColumns.children = targetMoveRes;
      const curHandlingCols = flattenColumnsData(currentColumns).map((item) =>
        buildHandlingData(item),
      );
      handleSave(curHandlingCols);
    } else if (isString(sort.collection)) {
      const targetSubColumns = sort.nodes;
      const targetOldIndex = currentColumns.findIndex(
        (item) => item.dataIndex === targetSubColumns[sort.oldIndex].node.id,
      );
      const targetNewIndex = currentColumns.findIndex(
        (item) => item.dataIndex === targetSubColumns[sort.newIndex].node.id,
      );
      const moveRes = arrayMove(currentColumns, targetOldIndex, targetNewIndex);
      const curHandlingCols = flattenColumnsData(moveRes).map((item) =>
        buildHandlingData(item),
      );
      handleSave(curHandlingCols);
    } else {
      const moveRes = arrayMove(currentColumns, sort.oldIndex, sort.newIndex);
      const curHandlingCols = flattenColumnsData(moveRes).map((item) =>
        buildHandlingData(item),
      );
      handleSave(curHandlingCols);
    }
  });

  const handleFixed = useMemoizedFn((column, fixed) => {
    const currentIndex = currentColumns.findIndex(
      (item) => item.dataIndex === column.dataIndex,
    );
    const currentColumn = currentColumns[currentIndex];
    if (!fixed) {
      currentColumns.splice(currentIndex, 1);
      currentColumns.splice(currentColumn.preIndex, 0, currentColumn);
    }
    currentColumn.fixed = fixed;
    currentColumn.preIndex = currentIndex;
    if (currentColumn.children) {
      currentColumn.children = currentColumn.children.map((subCol) => ({
        ...subCol,
        fixed: fixed,
      }));
    }
    const curHandlingCols = flattenColumnsData(currentColumns).map((item) =>
      buildHandlingData(item),
    );
    handleSave(curHandlingCols);
  });

  const renderDragItem = useMemoizedFn(
    (columns: MTableColProps[], collection?: string) => {
      return columns.map((col, index) => (
        <>
          <SortableItem
            key={`item-${col.dataIndex}`}
            index={index}
            value={col}
            collection={collection ?? 0}
          />
          {col.children && !isEmpty(col.children) && (
            <OptionsGroupContent key={`itemGroup-${col.dataIndex}`}>
              {col.children.map((child, idx) => (
                <SortableItem
                  key={`item-${child.dataIndex}`}
                  index={idx}
                  value={child}
                  collection={col.dataIndex}
                />
              ))}
            </OptionsGroupContent>
          )}
        </>
      ));
    },
  );

  const DragHandleComponent = SortableHandle(() => (
    <DragHandleStyled>
      <IconDragDotVertical />
    </DragHandleStyled>
  ));

  const SortableItem = SortableElement(({ value }: { value: any }) => {
    const checkboxNode = (
      <Checkbox
        value={value.dataIndex}
        disabled={value.disableHide || value.comingSoon}
        style={{ width: '100%' }}
      >
        {value.title}
      </Checkbox>
    );

    return (
      <DragItem id={value.dataIndex}>
        <div className="actionItem">
          <DragHandleComponent />
          {!value.children ? (
            value.comingSoon ? (
              <Tooltip content="待上线">{checkboxNode}</Tooltip>
            ) : (
              checkboxNode
            )
          ) : (
            <div style={{ padding: 8, fontSize: 13 }}>
              <span>{value.title}</span>
              <IconCaretDown style={{ marginLeft: 5 }} />
            </div>
          )}
        </div>

        {!value.parent && value.dataIndex !== 'key' && (
          <div className="fixedItem">
            <Tooltip
              content={
                value.fixed === 'left'
                  ? t['columnsSet.notFixed']
                  : t['columnsSet.leftFixed']
              }
            >
              <Button
                size="mini"
                type="text"
                icon={value.fixed === 'left' ? <IconClose /> : <IconToTop />}
                onClick={() => {
                  const targetFixed = value.fixed === 'left' ? null : 'left';
                  handleFixed(value, targetFixed);
                }}
              />
            </Tooltip>
            <Tooltip
              content={
                value.fixed === 'right'
                  ? t['columnsSet.notFixed']
                  : t['columnsSet.rightFixed']
              }
            >
              <Button
                size="mini"
                type="text"
                icon={
                  value.fixed === 'right' ? <IconClose /> : <IconToBottom />
                }
                onClick={() => {
                  const targetFixed = value.fixed === 'right' ? null : 'right';
                  handleFixed(value, targetFixed);
                }}
              />
            </Tooltip>
          </div>
        )}
      </DragItem>
    );
  });

  const SortableList = SortableContainer(
    ({ items, value: checkValue }: { items: any[]; value: string[] }) => {
      const leftColumns = items.filter((i) => i.fixed === 'left');
      const middleColumns = items.filter((i) => isEmpty(i.fixed));
      const rightColumns = items.filter((i) => i.fixed === 'right');

      return (
        <Checkbox.Group
          value={checkValue}
          direction="vertical"
          onChange={handleChange}
        >
          {isEmpty(leftColumns) && isEmpty(rightColumns) ? (
            renderDragItem(items)
          ) : (
            <>
              {!isEmpty(leftColumns) && (
                <div>
                  <FixedGroupTitle>{t['columnsSet.fixedLeft']}</FixedGroupTitle>
                  <div>{renderDragItem(leftColumns, 'left')}</div>
                </div>
              )}
              {!isEmpty(middleColumns) && (
                <div>
                  <FixedGroupTitle>{t['columnsSet.notFixed']}</FixedGroupTitle>
                  <div>{renderDragItem(middleColumns, 'middle')}</div>
                </div>
              )}
              {!isEmpty(rightColumns) && (
                <div>
                  <FixedGroupTitle>
                    {t['columnsSet.fixedRight']}
                  </FixedGroupTitle>
                  <div>{renderDragItem(rightColumns, 'right')}</div>
                </div>
              )}
            </>
          )}
        </Checkbox.Group>
      );
    },
  );

  return (
    <Dropdown
      droplist={
        <DropListWrapper>
          <Checkbox
            onChange={handleChangeAll}
            checked={checkAll}
            indeterminate={indeterminate}
            style={{ marginBottom: 5 }}
          >
            {checkAll ? t['columnsSet.unselectAll'] : t['columnsSet.selectAll']}
          </Checkbox>
          <SortableList
            items={currentColumns}
            value={value}
            onSortEnd={handleSortEnd}
            useDragHandle
          />
        </DropListWrapper>
      }
      trigger="click"
      position="br"
      unmountOnExit={false}
      triggerProps={{ updateOnScroll: true }}
      getPopupContainer={getPopupContainer}
    >
      <Button type={btnType as any} icon={<IconList />}>
        {t['columnsSet.fieldConfig']}
      </Button>
    </Dropdown>
  );
};

export default memo(MTableColumnsSet);
export type { MTableColumnsSetProps } from './interface';
