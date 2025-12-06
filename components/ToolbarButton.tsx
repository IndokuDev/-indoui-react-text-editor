import React from 'react';
import type { ToolbarButtonProps } from '../types';

export const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  onClick,
  isActive = false,
  disabled = false,
  title,
  children,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`indoui-toolbar-button ${isActive ? 'indoui-toolbar-button--active' : ''}`}
      aria-pressed={isActive}
    >
      {children}
    </button>
  );
};
