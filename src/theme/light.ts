import type { ColorTokens } from '../types/theme';
import { palette } from './colors';

export const lightColors: ColorTokens = {
  background: palette.white,
  foreground: palette.gray900,
  surface: palette.gray50,
  surfaceSecondary: palette.gray100,
  card: palette.white,
  cardForeground: palette.gray900,
  primary: palette.gray900,
  primaryForeground: palette.white,
  secondary: palette.gray100,
  secondaryForeground: palette.gray900,
  accent: palette.violet500,
  accentForeground: palette.white,
  muted: palette.gray100,
  mutedForeground: palette.gray500,
  success: palette.green500,
  successForeground: palette.white,
  warning: palette.amber500,
  warningForeground: palette.gray900,
  destructive: palette.red500,
  destructiveForeground: palette.white,
  border: palette.gray200,
  input: palette.gray200,
  ring: palette.blue500,
};
