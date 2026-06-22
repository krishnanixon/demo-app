import { useThemeContext } from '../theme/ThemeProvider';
import type { ColorScheme } from '../types/theme';

/**
 * Returns the resolved color scheme (light or dark).
 */
export function useColorScheme(): ColorScheme {
  return useThemeContext().colorScheme;
}
