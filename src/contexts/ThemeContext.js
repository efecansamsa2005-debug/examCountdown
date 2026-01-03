import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const lightColors = {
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

const darkColors = {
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

const ThemeContext = createContext({
  isDark: false,
  colors: lightColors,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [colors, setColors] = useState(lightColors);

  useEffect(() => {
    loadTheme();
  }, []);

  useEffect(() => {
    setColors(isDark ? darkColors : lightColors);
  }, [isDark]);

  const loadTheme = async () => {
    try {
      const saved = await AsyncStorage.getItem('darkMode');
      if (saved !== null) {
        setIsDark(JSON.parse(saved));
      }
    } catch (e) {
      console.log('Error loading theme:', e);
    }
  };

  const toggleTheme = async () => {
    try {
      const newValue = !isDark;
      setIsDark(newValue);
      await AsyncStorage.setItem('darkMode', JSON.stringify(newValue));
    } catch (e) {
      console.log('Error saving theme:', e);
    }
  };

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};