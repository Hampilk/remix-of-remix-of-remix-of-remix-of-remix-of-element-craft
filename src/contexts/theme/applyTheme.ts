import { ThemeState } from './types';

const radiusMap = { sharp: '0', rounded: '0.5rem', full: '9999px' };

/**
 * Applies theme-related CSS classes and variables to the DOM.
 */
export const applyTheme = (theme: ThemeState, root: HTMLElement = document.documentElement): void => {
  // Apply theme mode class
  root.classList.remove('light', 'dark');
  
  if (theme.mode === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.add(prefersDark ? 'dark' : 'light');
  } else {
    root.classList.add(theme.mode);
  }

  // Set CSS Variables
  root.style.setProperty('--radius', radiusMap[theme.shape]);
  root.style.setProperty('--primary', theme.colors.primary);
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--theme-scaling', `${theme.scaling}%`);
  root.style.setProperty('--border-width', `${theme.borderWidth}px`);
  
  // Custom properties for specific features (can be expanded)
  root.style.setProperty('--field-base-size', `${theme.fieldBaseSize}px`);
  root.style.setProperty('--selector-base-size', `${theme.selectorBaseSize}px`);
};
