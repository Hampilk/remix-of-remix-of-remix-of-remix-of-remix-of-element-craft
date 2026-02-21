export type ThemeMode = 'light' | 'dark' | 'system';
export type ShapePreset = 'sharp' | 'rounded' | 'full';
export type SolidStyle = 'color' | 'inverse' | 'contrast';
export type EffectStyle = 'flat' | 'plastic';
export type SurfaceStyle = 'filled' | 'translucent';
export type DataStyle = 'categorical' | 'divergent' | 'sequential';
export type TransitionStyle = 'all' | 'micro' | 'macro' | 'none';

export interface ColorPalette {
  primary: string;
  accent: string;
  neutral: 'slate' | 'gray' | 'zinc';
}

export interface ThemeState {
  mode: ThemeMode;
  shape: ShapePreset;
  colors: ColorPalette;
  solidStyle: SolidStyle;
  effectStyle: EffectStyle;
  surface: SurfaceStyle;
  scaling: number;
  dataStyle: DataStyle;
  transition: TransitionStyle;
  depthEffect: boolean;
  noiseEffect: boolean;
  borderWidth: number;
  fieldBaseSize: number;
  selectorBaseSize: number;
}

export interface ThemeContextType {
  theme: ThemeState;
  setTheme: React.Dispatch<React.SetStateAction<ThemeState>>;
  updateTheme: (updates: Partial<ThemeState>) => void;
  resetTheme: () => void;
}
