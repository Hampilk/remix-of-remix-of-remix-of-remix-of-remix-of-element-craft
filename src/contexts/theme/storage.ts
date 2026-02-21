import { ThemeState } from './types';
import { defaultTheme } from './defaults';

const STORAGE_KEY = 'theme-customizer';

export const getThemeFromStorage = (): ThemeState => {
  if (typeof window === 'undefined') return defaultTheme;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaultTheme, ...JSON.parse(stored) } : defaultTheme;
  } catch (error) {
    console.warn('Failed to load theme from storage:', error);
    return defaultTheme;
  }
};

export const saveThemeToStorage = (theme: ThemeState): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch (error) {
    console.warn('Failed to save theme to storage:', error);
  }
};
