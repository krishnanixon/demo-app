import { useThemeContext } from '../theme/ThemeProvider';
import type { Theme } from '../types/theme';

/**
 * Access the current theme tokens and theme controls.
 */
export function useTheme(): Theme {
  return useThemeContext().theme;
}

export function useThemeControls() {
  const { mode, colorScheme, setMode, toggleColorScheme } = useThemeContext();
  return { mode, colorScheme, setMode, toggleColorScheme };
}
