import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { createMMKV } from 'react-native-mmkv';
import { THEME_STORAGE_KEY } from '../constants';
import type { ColorScheme, Theme, ThemeMode } from '../types/theme';
import { darkColors } from './dark';
import { lightColors } from './light';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { componentSizes } from './sizes';
import { typography } from './typography';

const storage = createMMKV({ id: 'enterprise-ui-theme' });

export interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  colorScheme: ColorScheme;
  setMode: (mode: ThemeMode) => void;
  toggleColorScheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function buildTheme(colorScheme: ColorScheme): Theme {
  const colors = colorScheme === 'dark' ? darkColors : lightColors;
  return {
    colors,
    spacing,
    radius,
    typography: Object.fromEntries(
      Object.entries(typography).map(([key, style]) => [
        key,
        { ...style, color: colors.foreground },
      ]),
    ),
    shadows,
    sizes: Object.fromEntries(
      Object.entries(componentSizes).map(([key, val]) => [key, val.height]),
    ),
    isDark: colorScheme === 'dark',
  };
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
}

/**
 * Enterprise UI theme provider with light/dark/system modes and MMKV persistence.
 */
export function ThemeProvider({
  children,
  defaultMode = 'system',
}: ThemeProviderProps) {
  const systemScheme = useRNColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const stored = storage.getString(THEME_STORAGE_KEY) as ThemeMode | undefined;
    return stored ?? defaultMode;
  });

  const resolvedScheme: ColorScheme =
    mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;

  const setMode = useCallback((newMode: ThemeMode) => {
    setModeState(newMode);
    storage.set(THEME_STORAGE_KEY, newMode);
  }, []);

  const toggleColorScheme = useCallback(() => {
    const next: ColorScheme = resolvedScheme === 'dark' ? 'light' : 'dark';
    setMode(next);
  }, [resolvedScheme, setMode]);

  useEffect(() => {
    if (mode === 'system') {
      storage.set(THEME_STORAGE_KEY, 'system');
    }
  }, [mode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: buildTheme(resolvedScheme),
      mode,
      colorScheme: resolvedScheme,
      setMode,
      toggleColorScheme,
    }),
    [resolvedScheme, mode, setMode, toggleColorScheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return ctx;
}
