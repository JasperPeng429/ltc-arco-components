import styled, { createGlobalStyle } from 'styled-components';

export const COLUMNS_SET_CLS = 'mac-columns-set';

export const DropListWrapper = styled.div`
  background-color: #fff;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid #eee;
  display: flex;
  flex-direction: column;
  max-height: 66vh;
  overflow-y: scroll;

  .arco-checkbox-group {
    display: flex;
    flex-direction: column;
  }
`;

export const FixedGroupTitle = styled.div`
  padding: 5px 10px;
  font-size: 12px;
  border-top: 1px solid #efefef;
  color: #999;
`;

export const OptionsGroupContent = styled.div`
  border-top: 2px solid #eee;
  padding: 3px 5px;
  background-color: var(--color-neutral-2);
  border-radius: 4px;
  margin-bottom: 3px;
`;

export const DragHandle = styled.span`
  cursor: grab;
  width: 16px;
  display: inline-flex;
  align-items: center;
  color: #999;
`;

export const DragItem = styled.div`
  width: 100%;
  user-select: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 9999;
  cursor: pointer;
  border-radius: 6px;
  padding: 0px 5px;
  box-sizing: border-box;

  .actionItem {
    display: flex;
    flex: 1;
  }

  .fixedItem {
    display: flex;
    opacity: 0;
  }

  &:hover {
    background-color: var(--color-neutral-1);

    .fixedItem {
      opacity: 1;
      transition: 0.3s;
    }
  }
`;
