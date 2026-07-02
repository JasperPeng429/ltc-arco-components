import styled, { createGlobalStyle } from 'styled-components';

/**
 * 唯一 className 前缀，用于限定全局样式作用域
 */
export const M_TABLE_CLS = 'm-table';

/**
 * 全局样式注入：覆盖 Arco Table 内部样式
 * 通过 .${M_TABLE_CLS} 前缀限定作用域
 */
export const MTableGlobalStyle = createGlobalStyle`
  .${M_TABLE_CLS} {
    .arco-table-td {
      padding: 10px 12px;
    }

    .arco-table-cell {
      min-height: 32px;
      display: flex;
      justify-content: center;
      align-items: center;

      .arco-table-cell-wrap-value {
        flex: 1;
        line-height: 1.1715;
        white-space: pre-wrap;
      }
    }

    .arco-table-th-item {
      min-height: 26px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .arco-table-col-has-sorter .arco-table-cell-with-sorter {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    /* 汇总栏处理 */
    .arco-table-tfoot .arco-table-td {
      background-color: #f6f9ff;
      font-weight: 600;

      .arco-statistic .arco-statistic-value {
        font-weight: 600 !important;
      }
    }

    .arco-table-tfoot {
      z-index: 2;
      overflow-x: hidden;
      margin-bottom: 0px !important;
    }

    /* 让表头可以根据 \n 换行 */
    .arco-table-th-item-title {
      white-space: pre-line;
    }

    .arco-table-cell-expand-icon {
      margin-right: 5px;
    }
  }
`;

/**
 * InnerFormItem 全局样式：覆盖 Arco Form.Item 内部结构
 */
export const InnerFormItemGlobalStyle = createGlobalStyle`
  .meditable-inner-form-item {
    position: relative;

    .arco-form-label-item {
      display: none;
    }

    .arco-form-message {
      position: absolute;
      right: -16px;
      bottom: 6px;
    }
  }
`;

export const INNER_FORM_ITEM_CLS = 'meditable-inner-form-item';

/**
 * requireInfoIcon 样式常量（简单属性，使用内联 style）
 */
export const requireInfoIconStyle: React.CSSProperties = {
  fontSize: 14,
  cursor: 'pointer',
};

/**
 * 行选择工具栏
 */
export const TableRowSelection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #efefef;
  padding: 10px 0;
`;

/**
 * 行选择工具栏 - 文字区域
 */
export const TableRowSelectionText = styled.div`
  padding: 0 10px;
`;

/**
 * 单行省略文本
 */
export const TextOneLine = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  line-height: 16px;
`;

/**
 * 两行省略文本
 */
export const TextTwoLine = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 16px;
`;

/**
 * Tooltip 内富文本容器
 */
export const TooltipNotes = styled.div`
  white-space: pre-wrap;
  max-width: 350px;
  overflow: hidden;

  p {
    margin: 0;
  }

  img {
    max-width: 326px;
    height: auto;
    object-fit: contain;
  }

  a {
    color: #999;
  }
`;

/**
 * 长文本省略（两行）
 */
export const TextLong = styled.div`
  white-space: pre-wrap;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;
