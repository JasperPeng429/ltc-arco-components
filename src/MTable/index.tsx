import React, { memo, useMemo, useState } from 'react';
import {
  Button,
  Divider,
  PaginationProps,
  Space,
  Statistic,
  Table,
  Tooltip,
} from '@arco-design/web-react';
import { useMemoizedFn } from 'ahooks';
import { MTableProps, MTableColProps } from './interface';
import { isEmpty, isNil, isNumber } from 'lodash';
import EditableCell from './components/EditableCell';
import EditableRow from './components/EditableRow';
import { MTableGlobalStyle, M_TABLE_CLS, TableRowSelection } from './styles';
import { SorterInfo } from '@arco-design/web-react/es/Table/interface';
import { IconCloseCircle, IconInfoCircle } from '@arco-design/web-react/icon';
import { defaultLocale } from './locale';
import { renderStatisticData } from './_utils';

/**
 * 默认列配置
 */
export const defaultColumnsProps = {
  width: 150,
  align: 'center',
  //调整表格默认第一次点击为降序
  sortDirections: ['descend', 'ascend'],
  render: (col, record, idx) => {
    // 默认的显示处理
    if (!isNumber(col) && isEmpty(col)) {
      return <span style={{ color: '#999' }}>--</span>;
    } else if (isNumber(col)) {
      return Math.round(col).toLocaleString();
    } else {
      return col;
    }
  },
};

/**
 * 默认汇总栏渲染：数字类型展示千分位格式
 */
const defaultSummaryRender = (value: any) => {
  if (isNil(value)) {
    return <span style={{ color: '#999' }}>--</span>;
  }
  if (isNumber(value)) {
    return renderStatisticData({
      value: value,
    });
  }
  return value;
};

const MTable = ({
  dataSource,
  summaryData,
  columns,
  isReadonly,
  pagination,
  pageFieldNames,
  sortFieldNames,
  locale,
  onSearch,
  onSave,
  rowSelectionRender,
  getPopupContainer,
  ...rest
}: MTableProps) => {
  const t = { ...defaultLocale, ...locale };
  const orderByKey = sortFieldNames?.orderBy || 'orderBy';
  const orderKey = sortFieldNames?.order || 'order';
  const ascValue = sortFieldNames?.ascValue || 'ASC';
  const descValue = sortFieldNames?.descValue || 'DESC';
  const [sortParams, setSortParams] = useState<
    Record<string, string | undefined>
  >({
    [orderByKey]: undefined,
    [orderKey]: undefined,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<(string | number)[]>(
    [],
  );
  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  //  cell 和 row 的编辑需要套上useMemoizedFn不然会有清空
  const renderRow = useMemoizedFn((props) => {
    return <EditableRow {...props} />;
  });
  const renderCell = useMemoizedFn((props) => {
    return <EditableCell {...props} locale={locale} />;
  });

  // 构建列的额外属性
  const buildColumnExtra = useMemoizedFn((column: MTableColProps) => {
    return {
      ...column,
      title: (
        <Space>
          {column.editRequired && <span style={{ color: 'red' }}>*</span>}
          {column.title}
          {column.titleTips && (
            <Tooltip content={column.titleTips}>
              <IconInfoCircle style={{ color: '#999', fontSize: 16 }} />
            </Tooltip>
          )}
        </Space>
      ),
      // 将sortOrder改为完全受控
      sortOrder:
        column.sorter &&
        sortParams &&
        sortParams[orderByKey] === column.dataIndex
          ? sortParams[orderKey] === ascValue
            ? 'ascend'
            : 'descend'
          : undefined,
    };
  });

  // 构建columns
  const currentColumns = useMemo(() => {
    const innerBuild = (column) => {
      return {
        ...defaultColumnsProps,
        onCell: () => ({
          onHandleSave: onSave,
        }),
        ...buildColumnExtra(column),
      };
    };

    const resCols = columns.map((column) => {
      if (column.children) {
        return {
          ...column,
          children: column.children.map((item) => innerBuild(item)),
        };
      } else {
        return innerBuild(column);
      }
    });

    return resCols;
  }, [columns, sortParams]);

  // 如果有summaryData开启总结栏
  const buildSummary = useMemoizedFn(() => {
    if (isEmpty(summaryData)) return;
    const res = [];
    currentColumns.forEach((item, index) => {
      if (item.children) {
        item.children.forEach((child, idx) => {
          res.push(
            <Table.Summary.Cell
              style={{
                textAlign: 'center',
              }}
              key={`summary_${child.dataIndex}_${idx}`}
            >
              {child.summaryRender
                ? child.summaryRender(summaryData[child.dataIndex], summaryData)
                : defaultSummaryRender(summaryData[child.dataIndex])}
            </Table.Summary.Cell>,
          );
        });
      } else {
        res.push(
          <Table.Summary.Cell
            style={{
              textAlign: 'center',
            }}
            key={`summary_${item.dataIndex}_${index}`}
          >
            {index === 0 ? (
              t['mTable.summary']
            ) : isNil(summaryData[item.dataIndex]) ? (
              <span style={{ color: '#999' }}>--</span>
            ) : item.summaryRender ? (
              item.summaryRender(summaryData[item.dataIndex], summaryData)
            ) : (
              defaultSummaryRender(summaryData[item.dataIndex])
            )}
          </Table.Summary.Cell>,
        );
      }
    });

    // top固定需要将scrollY传入
    return rowSelectionRender || rest?.rowSelection ? (
      <Table.Summary fixed="top">
        <Table.Summary.Row>
          {/* 有选择列需要添加占位，不然会错位 */}
          <Table.Summary.Cell
            style={{
              textAlign: 'center',
            }}
          >
            <span style={{ color: '#999' }}>--</span>
          </Table.Summary.Cell>
          {res}
        </Table.Summary.Row>
      </Table.Summary>
    ) : (
      <Table.Summary fixed="top">
        <Table.Summary.Row>{res}</Table.Summary.Row>
      </Table.Summary>
    );
  });

  // 渲染行选择工具栏
  const renderSelectionToolbar = useMemoizedFn(() => {
    // 始终调用 rowSelectionRender 以确保父组件状态同步
    const renderContent = rowSelectionRender(selectedRowKeys, selectedRows);
    // 只在有选中项时显示工具栏
    if (isEmpty(selectedRowKeys)) {
      return null;
    }
    return (
      <TableRowSelection>
        <Space
          split={<Divider type="vertical" style={{ margin: '0 6px' }} />}
          size={0}
        >
          <div style={{ padding: '0 10px', color: '#eee' }}>
            {t['mTable.selectedItems'].replace(
              '{count}',
              String(selectedRowKeys.length),
            )}
          </div>
          <Button
            type="text"
            icon={<IconCloseCircle />}
            status="danger"
            onClick={() => {
              setSelectedRowKeys([]);
              setSelectedRows([]);
            }}
          >
            {t['mTable.cancelSelection']}
          </Button>
          {renderContent}
        </Space>
      </TableRowSelection>
    );
  });

  return (
    <div>
      <MTableGlobalStyle />
      <Table
        border={{
          headerCell: true,
        }}
        showSorterTooltip={false}
        {...rest}
        data={dataSource}
        className={`${M_TABLE_CLS}${rest.className ? ` ${rest.className}` : ''}`}
        components={
          !isReadonly
            ? {
                body: {
                  row: renderRow,
                  cell: renderCell,
                },
                ...rest.components,
              }
            : rest.components
        }
        columns={currentColumns as any}
        summary={summaryData && buildSummary}
        onChange={(pagination: PaginationProps, sorter: SorterInfo) => {
          // 在分页时同步排序
          const currentSort = !sorter.field
            ? sortParams
            : {
                [orderByKey]: sorter.direction ? sorter.field : undefined,
                [orderKey]: sorter.direction
                  ? sorter.direction === 'ascend'
                    ? ascValue
                    : descValue
                  : undefined,
              };

          onSearch?.({
            pageParams: {
              [pageFieldNames?.page || 'page']: pagination?.current,
              [pageFieldNames?.limit || 'limit']: pagination?.pageSize,
            },
            sortParams: currentSort as Record<string, string | undefined>,
          });
          setSortParams(currentSort as Record<string, string | undefined>);
        }}
        pagination={
          pagination
            ? {
                size: 'mini',
                showTotal: true,
                sizeCanChange: true,
                sizeOptions: [10, 20, 30, 50, 100],
                ...(pagination as any),
              }
            : false
        }
        rowSelection={
          rest.rowSelection
            ? rest.rowSelection // 可以完全受控rowSelection
            : rowSelectionRender && {
                columnWidth: 60,
                selectedRowKeys,
                onChange: (selectedRowKeys, selectedRows) => {
                  setSelectedRowKeys(selectedRowKeys);
                  setSelectedRows(selectedRows);
                },
              }
        }
      />

      {/* 渲染行选择组件工具栏 */}
      {rowSelectionRender && renderSelectionToolbar()}
    </div>
  );
};

import MTableColumnsSet from './ColumnsSet';

const MTableWithSub = memo(MTable) as ReturnType<typeof memo<typeof MTable>> & {
  ColumnsSet: typeof MTableColumnsSet;
};
MTableWithSub.ColumnsSet = MTableColumnsSet;

export default MTableWithSub;
