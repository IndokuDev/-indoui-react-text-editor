import { useState, useEffect, useCallback } from 'react';
import type { EditorTheme } from '../types';

const THEME_KEY = 'theme';

function getStoredTheme(): EditorTheme {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  // Check system preference
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function useTheme(themeOverride?: EditorTheme): EditorTheme {
  const [theme, setTheme] = useState<EditorTheme>(() => 
    themeOverride ?? getStoredTheme()
  );

  const handleStorageChange = useCallback((e: StorageEvent) => {
    if (e.key === THEME_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
      setTheme(e.newValue);
    }
  }, []);

  const handleCustomEvent = useCallback(() => {
    if (!themeOverride) {
      setTheme(getStoredTheme());
    }
  }, [themeOverride]);

  useEffect(() => {
    if (themeOverride) {
      setTheme(themeOverride);
      return;
    }

    // Listen for storage changes from other tabs
    window.addEventListener('storage', handleStorageChange);
    
    // Listen for custom theme change events within the same tab
    window.addEventListener('themeChange', handleCustomEvent);

    // Poll for changes (fallback for same-tab localStorage changes)
    const interval = setInterval(() => {
      const current = getStoredTheme();
      setTheme(prev => prev !== current ? current : prev);
    }, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChange', handleCustomEvent);
      clearInterval(interval);
    };
  }, [themeOverride, handleStorageChange, handleCustomEvent]);

  return theme;
}

// Utility to set theme and dispatch event
export function setTheme(theme: EditorTheme): void {
  localStorage.setItem(THEME_KEY, theme);
  window.dispatchEvent(new CustomEvent('themeChange', { detail: theme }));
}

export function toggleTheme(): EditorTheme {
  const current = getStoredTheme();
  const next: EditorTheme = current === 'light' ? 'dark' : 'light';
  setTheme(next);
  return next;
}
