// Components
export { TextEditor } from './components/TextEditor';
export { Toolbar } from './components/Toolbar';
export { ToolbarButton } from './components/ToolbarButton';

// Types
export type { 
  TextEditorProps, 
  ToolbarConfig, 
  ToolbarButtonProps,
  EditorTheme 
} from './types';

// Constants
export { 
  defaultToolbar, 
  FONT_SIZES, 
  FONT_FAMILIES,
  COLORS 
} from './types';

// Extensions
export { FontSize } from './extensions/FontSize';

// Hooks
export { useTheme, toggleTheme } from './hooks/useTheme';

// CSS
// Import styles without type declarations
// @ts-ignore
import './styles/editor.css';
export {}; 
