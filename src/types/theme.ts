import type { TextStyle, ViewStyle } from 'react-native';

export type ColorScheme = 'light' | 'dark';
export type ThemeMode = ColorScheme | 'system';

export interface ColorTokens {
  background: string;
  foreground: string;
  surface: string;
  surfaceSecondary: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  ring: string;
}

export interface ShadowToken {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface Theme {
  colors: ColorTokens;
  spacing: Record<string, number>;
  radius: Record<string, number>;
  typography: Record<string, TextStyle>;
  shadows: Record<string, ShadowToken>;
  sizes: Record<string, number>;
  isDark: boolean;
}

export type ComponentVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive'
  | 'success'
  | 'warning';

export type ComponentSize = 'sm' | 'md' | 'lg';

export type CardVariant = 'default' | 'outline' | 'elevated' | 'glass';
export type CardSize = 'compact' | 'default' | 'comfortable';

export type FeedbackVariant = 'success' | 'error' | 'warning' | 'info';

export type StyleValue = ViewStyle | TextStyle | undefined;
