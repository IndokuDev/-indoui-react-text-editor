import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import Image from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import Youtube from '@tiptap/extension-youtube';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import FontFamily from '@tiptap/extension-font-family';
import { FontSize } from '../extensions/FontSize';
import { Toolbar } from './Toolbar';
import { useTheme } from '../hooks/useTheme';
import type { TextEditorProps } from '../types';
import { defaultToolbar } from '../types';
import '../styles/editor.css';

export const TextEditor: React.FC<TextEditorProps> = ({
  value = '',
  onChange,
  placeholder = 'Start typing...',
  disabled = false,
  autoFocus = false,
  className = '',
  colorPalette = 'gray',
  size = 'md',
  variant = 'outline',

  w,
  h,
  minW,
  maxW,
  minH,
  maxH,
  minHeight = 200,
  maxHeight,
  Height,
  minWidth = 270,
  maxWidth,
  width,
  resizable = false,
  theme: themeOverride,
  toolbar = defaultToolbar,
}) => {
  const theme = useTheme(themeOverride);
  const isInternalUpdate = useRef(false);
  const [height, setHeight] = useState<number>(
    typeof minHeight === 'number' ? minHeight : 200
  );

  const resizeRef = useRef<HTMLDivElement>(null);
  const isResizing = useRef(false);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!resizable) return;
      e.preventDefault();
      isResizing.current = true;

      const startY = e.clientY;
      const startHeight = height;

      const handleMouseMove = (e: MouseEvent) => {
        if (!isResizing.current) return;
        const deltaY = e.clientY - startY;
        let newHeight = startHeight + deltaY;

        const min = typeof minHeight === 'number' ? minHeight : 100;
        const max = typeof maxHeight === 'number' ? maxHeight : Infinity;

        newHeight = Math.max(min, Math.min(max, newHeight));
        setHeight(newHeight);
      };

      const handleMouseUp = () => {
        isResizing.current = false;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [resizable, height, minHeight, maxHeight]
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      Placeholder.configure({
        placeholder,
        emptyEditorClass: 'indoui-editor-empty',
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
        HTMLAttributes: { class: 'indoui-image' },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: { class: 'indoui-table' },
      }),
      TableRow,
      TableCell,
      TableHeader,
      Youtube.configure({
        inline: false,
        nocookie: true,
        HTMLAttributes: { class: 'indoui-youtube' },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: 'indoui-link' },
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Subscript,
      Superscript,
      FontFamily,
      FontSize,
    ],
    content: value,
    editable: !disabled,
    autofocus: autoFocus,
    onUpdate: ({ editor }) => {
      if (isInternalUpdate.current) return;
      const html = editor.getHTML();
      const cleanHtml = html === '<p></p>' ? '' : html;
      onChange?.(cleanHtml);
    },
  });

  useEffect(() => {
    if (!editor) return;

    const current = editor.getHTML();
    const normalizedCurrent = current === '<p></p>' ? '' : current;
    const normalizedValue = value || '';

    if (normalizedCurrent !== normalizedValue) {
      isInternalUpdate.current = true;
      editor.commands.setContent(normalizedValue || '<p></p>', {
        emitUpdate: false,
      });
      isInternalUpdate.current = false;
    }
  }, [value, editor]);

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [disabled, editor]);

  const containerStyle: React.CSSProperties = resizable
    ? {
      height: `${height}px`,
      overflowY: 'auto',
    }
    : {
      minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
      ...(maxHeight && {
        maxHeight:
          typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
        overflowY: 'auto',
      }),
    };

  return (
    <div
        className={`
      indoui-text-editor 
      indoui-theme-${theme} 
      indoui-color-${colorPalette}
      indoui-size-${size}
      indoui-variant-${variant}
      ${disabled ? 'indoui-text-editor--disabled' : ''} 
      ${className}
    `}
      data-theme={theme}
      style={{
        width: w ?? (typeof width === 'number' ? `${width}px` : width),
        height: h ?? Height,
        minWidth: minW ?? minWidth,
        maxWidth: maxW ?? maxWidth,
        minHeight: minH ?? minHeight,
        maxHeight: maxH ?? maxHeight,
      }}
    >
      <Toolbar editor={editor} config={toolbar} disabled={disabled} />

      <div className="indoui-editor-content" style={containerStyle}>
        <EditorContent editor={editor} />
      </div>

      {resizable && (
        <div
          ref={resizeRef}
          className="indoui-resize-handle"
          onMouseDown={handleMouseDown}
        >
          <div className="indoui-resize-grip" />
        </div>
      )}
    </div>
  );
};
