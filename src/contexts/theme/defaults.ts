import { ThemeState } from './types';

export const defaultTheme: ThemeState = {
  mode: 'system',
  shape: 'rounded',
  colors: {
    primary: '217 91% 60%',
    accent: '142 76% 36%',
    neutral: 'slate',
  },
  solidStyle: 'color',
  effectStyle: 'flat',
  surface: 'translucent',
  scaling: 100,
  dataStyle: 'categorical',
  transition: 'all',
  depthEffect: false,
  noiseEffect: false,
  borderWidth: 1,
  fieldBaseSize: 4,
  selectorBaseSize: 4,
};
