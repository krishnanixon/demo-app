import type { ColorTokens } from '../types/theme';
import { palette } from './colors';

/** Premium dark theme inspired by Linear, Vercel, and Notion. */
export const darkColors: ColorTokens = {
  background: palette.gray950,
  foreground: palette.gray50,
  surface: palette.gray900,
  surfaceSecondary: palette.gray850,
  card: palette.gray900,
  cardForeground: palette.gray50,
  primary: palette.gray50,
  primaryForeground: palette.gray900,
  secondary: palette.gray800,
  secondaryForeground: palette.gray50,
  accent: palette.violet500,
  accentForeground: palette.white,
  muted: palette.gray800,
  mutedForeground: palette.gray400,
  success: palette.green500,
  successForeground: palette.white,
  warning: palette.amber500,
  warningForeground: palette.gray900,
  destructive: palette.red500,
  destructiveForeground: palette.white,
  border: palette.gray800,
  input: palette.gray800,
  ring: palette.blue500,
};
