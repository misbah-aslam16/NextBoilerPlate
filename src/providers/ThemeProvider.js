'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { theme, getThemeValue, withOpacity } from '@/config/theme';

// Create the Theme Context
const ThemeContext = createContext();

// Custom hook to use the theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  // Memoize theme utilities to avoid unnecessary re-renders
  const themeUtils = useMemo(() => ({
    // Get color value from theme
    getColor: (path, fallback = '#000000') => {
      const value = getThemeValue(theme, `colors.${path}`);
      return value || fallback;
    },

    // Get color with opacity
    getColorWithOpacity: (path, opacity, fallback = '#000000') => {
      const color = getThemeValue(theme, `colors.${path}`);
      return withOpacity(color || fallback, opacity);
    },

    // Get spacing value
    getSpacing: (key) => {
      return theme.spacing[key] || '1rem';
    },

    // Get typography value
    getTypography: (type, key) => {
      return theme.typography[type]?.[key] || theme.typography.fontSize.base;
    },

    // Get border radius
    getBorderRadius: (key) => {
      return theme.borderRadius[key] || '0';
    },

    // Get shadow
    getShadow: (key) => {
      return theme.shadows[key] || 'none';
    },

    // Get breakpoint
    getBreakpoint: (key) => {
      return theme.breakpoints[key] || '768px';
    },

    // Direct access to theme
    theme,
  }), []);

  const contextValue = {
    ...themeUtils,
    // Convenience methods for common use cases
    colors: theme.colors,
    spacing: theme.spacing,
    typography: theme.typography,
    borderRadius: theme.borderRadius,
    shadows: theme.shadows,
    breakpoints: theme.breakpoints,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
