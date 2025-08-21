import { createContext, useState, useEffect } from 'react';

const themes = {
  green: {
    primary: '#16a34a',
    dark: '#166534',
    hover: '#22c55e',
    name: 'Green',
    emoji: '🟢',
  },
  blue: {
    primary: '#2563eb',
    dark: '#1e3a8a',
    hover: '#3b82f6',
    name: 'Blue',
    emoji: '🔵',
  },
  purple: {
    primary: '#7c3aed',
    dark: '#4c1d95',
    hover: '#8b5cf6',
    name: 'Purple',
    emoji: '🟣',
  },
  red: {
    primary: '#dc2626',
    dark: '#7f1d1d',
    hover: '#ef4444',
    name: 'Red',
    emoji: '🔴',
  },
};

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('green');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('teacher-portfolio-theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Update CSS variables when theme changes
  useEffect(() => {
    const theme = themes[currentTheme];
    const root = document.documentElement;
    
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-primary-dark', theme.dark);
    root.style.setProperty('--theme-primary-hover', theme.hover);
    
    // Save to localStorage
    localStorage.setItem('teacher-portfolio-theme', currentTheme);
  }, [currentTheme]);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  const value = {
    currentTheme,
    theme: themes[currentTheme],
    themes,
    changeTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};