import styled, { createGlobalStyle } from 'styled-components';
import type { MEditorCoreProps } from './interface';

export const EditorGlobalStyle = createGlobalStyle`
  .mac-editor-core {
    position: relative;
    border-radius: 8px;
    border: 1px solid var(--color-neutral-3);
    box-sizing: border-box;

    .editor-container {
      background-color: transparent;
      border-radius: 8px;
      display: flex;
      flex-direction: column;

      .w-e-toolbar {
        background-color: transparent;
      }

      [data-w-e-textarea] {
        flex: 1;
        display: flex;
      }

      .w-e-text-container {
        flex: 1;
        height: inherit;
        background-color: transparent;
      }

      .w-e-bar-item {
        padding: 3px;
      }

      .w-e-text-container [data-slate-editor] {
        padding: 5px 10px;
      }
      .w-e-text-container [data-slate-editor] p {
        margin: 0;
      }

      .w-e-text-placeholder {
        color: var(--color-text-3);
        top: 7px;
        font-size: 13px;
      }
    }

    .editor-container.readonly {
      .w-e-text-container {
        background-color: #f2f3f5;
        border-radius: 8px;
      }
    }

    u span {
      text-decoration: underline;
    }

    s span {
      text-decoration: line-through;
    }
  }
`;

export const EditorContainer = styled.div`
  width: 100%;
`;

export const ExtraWrapper = styled.div<{
  $position: MEditorCoreProps['extraPosition'];
}>`
  position: absolute;
  font-size: 11px;
  z-index: 10;

  ${({ $position }) => {
    switch ($position) {
      case 'bottom-left':
        return { left: 10, bottom: 5 };
      case 'top-right':
        return { right: 10, top: 5 };
      case 'top-left':
        return { left: 10, top: 5 };
      case 'bottom-right':
      default:
        return { right: 10, bottom: 5 };
    }
  }}
`;
