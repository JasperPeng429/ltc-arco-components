import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor';
import '@wangeditor/editor/dist/css/style.css';
import { i18nChangeLanguage } from '@wangeditor/editor';
import { useMemoizedFn } from 'ahooks';
import { MEditorCoreProps } from './interface';
import { EditorGlobalStyle, EditorContainer, ExtraWrapper } from './styles';

const MEditorCore = ({
  value,
  onChange,
  onEditorChange,
  onCreated,
  editable = true,
  placeholder,
  maxHeight,
  maxLength,
  toolbarConfig,
  editorConfig,
  extra,
  extraPosition,
}: MEditorCoreProps) => {
  const [editor, setEditor] = useState<IDomEditor | null>(null);
  const [curValue, setCurValue] = useState<string>(value ?? '');
  const editorRef = useRef<IDomEditor | null>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  // 国际化：读取 localStorage，兼容 Arco Design 方案
  useEffect(() => {
    const lang = localStorage.getItem('arco-lang') || 'zh-CN';
    i18nChangeLanguage(lang !== 'zh-CN' ? 'en' : 'zh-CN');
  }, []);

  // 值同步：外部 value 变化时更新编辑器
  useEffect(() => {
    const ed = editorRef.current;
    if (!ed) return;

    try {
      const newVal = value ?? '';
      if (ed.getHtml() !== newVal) {
        ed.setHtml(newVal);
        setCurValue(newVal);
      }
    } catch {
      setTimeout(() => {
        const newVal = value ?? '';
        ed.setHtml(newVal);
        setCurValue(newVal);
      }, 10);
    }
  }, [value]);

  // 编辑/只读切换
  useEffect(() => {
    if (!editor) return;
    if (editable) {
      editor.enable();
    } else {
      editor.disable();
    }
  }, [editable, editor]);

  // editor 创建回调
  const handleCreated = useCallback(
    (ed: IDomEditor) => {
      editorRef.current = ed;
      // 立即设置初始值，避免编辑器创建时自动触发 onChange 将内容置为空
      const initialVal = valueRef.current ?? '';
      if (initialVal) {
        ed.setHtml(initialVal);
      }
      setCurValue(initialVal);
      setEditor(ed);
      onCreated?.(ed);
    },
    [onCreated],
  );

  // 内容变化回调
  const handleOnChange = useMemoizedFn((ed: IDomEditor) => {
    const html = ed.getHtml();
    const isActive = ed.isFocused();
    const isEmptyInput = isEmpty(curValue) && html === '<p><br></p>';

    // 编辑器尚未同步外部初始值时，跳过空内容变更回调
    if (html === '<p><br></p>' && !isEmpty(value)) return;

    if (!isActive || !editable || curValue === html || isEmptyInput) return;

    // 自动转换 wangeditor 空值为空字符串
    const finalHtml = html === '<p><br></p>' ? '' : html;

    onChange?.(finalHtml);
    onEditorChange?.(ed);
    setCurValue(finalHtml);
  });

  // 默认工具栏配置
  const defaultToolbarConfig: Partial<IToolbarConfig> = {
    toolbarKeys: [
      'headerSelect',
      'blockquote',
      '|',
      'bold',
      'italic',
      'underline',
      'through',
      'color',
      'bgColor',
      'clearStyle',
      '|',
      'emotion',
      {
        key: 'group-image',
        title: '图片',
        iconSvg:
          '<svg viewBox="0 0 1024 1024"><path d="M959.877 128l0.123 0.123v767.775l-0.123 0.122H64.102l-0.122-0.122V128.123l0.122-0.123h895.775zM960 64H64C28.795 64 0 92.795 0 128v768c0 35.205 28.795 64 64 64h896c35.205 0 64-28.795 64-64V128c0-35.205-28.795-64-64-64zM832 288.01c0 53.023-42.988 96.01-96.01 96.01s-96.01-42.987-96.01-96.01S682.967 192 735.99 192 832 234.988 832 288.01zM896 832H128V704l224.01-384 256 320h64l224.01-192z"></path></svg>',
        menuKeys: ['insertImage', 'uploadImage'],
      },
      '|',
      'undo',
      'redo',
    ],
    ...toolbarConfig,
  };

  // 默认编辑器配置
  const defaultEditorConfig: Partial<IEditorConfig> = {
    placeholder: placeholder ?? '',
    autoFocus: false,
    maxLength,
    hoverbarKeys: {
      image: { menuKeys: [] },
    },
    ...editorConfig,
  };

  return (
    <>
      <EditorGlobalStyle />
      <EditorContainer className="mac-editor-core">
        <div
          className={`editor-container${!editable ? ' readonly' : ''}`}
          style={{
            minHeight: '200px',
            maxHeight: maxHeight ?? undefined,
            overflow: maxHeight ? 'auto' : undefined,
          }}
        >
          {editable && (
            <Toolbar
              editor={editor}
              defaultConfig={defaultToolbarConfig}
              style={{ borderBottom: '1px solid #efefef' }}
            />
          )}
          <Editor
            defaultConfig={defaultEditorConfig}
            onCreated={handleCreated}
            onChange={handleOnChange}
          />
          {extra && (
            <ExtraWrapper $position={extraPosition}>
              {extra}
            </ExtraWrapper>
          )}
        </div>
      </EditorContainer>
    </>
  );
};

export default memo(MEditorCore);
export type { MEditorCoreProps, MEditorCoreLocale } from './interface';
