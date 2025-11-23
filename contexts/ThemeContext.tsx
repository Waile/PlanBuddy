/**
 * ==============================================================================
 * FILE: contexts/ThemeContext.tsx
 * 
 * DESCRIPTION:
 * THIS CONTEXT PROVIDES THEME COLORS THAT AUTOMATICALLY ADAPT TO THE DEVICE'S
 * COLOR SCHEME (LIGHT OR DARK MODE). IT DETECTS THE PHONE'S SETTINGS AND
 * PROVIDES APPROPRIATE COLORS FOR ALL UI COMPONENTS.
 * ==============================================================================
 */

import React, { createContext, ReactNode, useContext } from 'react';
import { useColorScheme } from 'react-native';

// TYPE DEFINITION FOR THEME COLORS
interface ThemeColors {
  background: string;
  surface: string;
  primary: string;
  text: string;
  textSecondary: string;
  border: string;
  inputBackground: string;
  error: string;
  errorBackground: string;
  success: string;
  white: string;
  shadow: string;
}

// LIGHT MODE COLOR PALETTE
const lightColors: ThemeColors = {
  background: '#f5f5f5',
  surface: '#ffffff',
  primary: '#2563eb',
  text: '#333333',
  textSecondary: '#666666',
  border: '#e5e5e5',
  inputBackground: '#fafafa',
  error: '#dc2626',
  errorBackground: '#fee2e2',
  success: '#10b981',
  white: '#ffffff',
  shadow: '#000000',
};

// DARK MODE COLOR PALETTE
const darkColors: ThemeColors = {
  background: '#121212',
  surface: '#1e1e1e',
  primary: '#3b82f6',
  text: '#e5e5e5',
  textSecondary: '#a3a3a3',
  border: '#333333',
  inputBackground: '#2a2a2a',
  error: '#ef4444',
  errorBackground: '#7f1d1d',
  success: '#10b981',
  white: '#ffffff',
  shadow: '#000000',
};

// CONTEXT TYPE
interface ThemeContextType {
  colors: ThemeColors;
  isDark: boolean;
}

// CREATE THEME CONTEXT
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * THEME PROVIDER COMPONENT THAT WRAPS THE APP
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // DETECT DEVICE COLOR SCHEME
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // SELECT APPROPRIATE COLOR PALETTE
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ colors, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * HOOK TO ACCESS THEME COLORS IN COMPONENTS
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

