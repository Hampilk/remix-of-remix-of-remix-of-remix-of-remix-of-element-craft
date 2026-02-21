import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { ThemeState, ThemeContextType } from './types';
import { defaultTheme } from './defaults';
import { getThemeFromStorage, saveThemeToStorage } from './storage';
import { applyTheme } from './applyTheme';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeState>(getThemeFromStorage);

  useEffect(() => {
    saveThemeToStorage(theme);
    applyTheme(theme);
  }, [theme]);

  const updateTheme = useCallback((updates: Partial<ThemeState>) => {
    setTheme(prev => ({ ...prev, ...updates }));
  }, []);

  const resetTheme = useCallback(() => setTheme(defaultTheme), []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
