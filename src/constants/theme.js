import { Appearance } from 'react-native';

export const lightColors = {
  primary: '#1a1a2e',
  secondary: '#16213e',
  accent: '#0f3460',
  highlight: '#e94560',
  background: '#f8f9fa',
  surface: '#ffffff',
  text: '#1a1a2e',
  textSecondary: '#6c757d',
  textLight: '#ffffff',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  border: '#e5e7eb',
  gradientStart: '#1a1a2e',
  gradientEnd: '#16213e',
};

export const darkColors = {
  primary: '#6366f1',
  secondary: '#4f46e5',
  accent: '#818cf8',
  highlight: '#f472b6',
  background: '#0a0a0a',
  surface: '#171717',
  text: '#ffffff',
  textSecondary: '#a1a1aa',
  textLight: '#ffffff',
  success: '#34d399',
  warning: '#fbbf24',
  error: '#f87171',
  info: '#60a5fa',
  border: '#262626',
  gradientStart: '#1e1b4b',
  gradientEnd: '#0f0a1a',
};

// Şimdilik light mode kullan, dark mode için AsyncStorage ile state yönetimi lazım
export const Colors = lightColors;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

