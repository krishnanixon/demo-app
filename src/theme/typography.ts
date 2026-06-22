import type { TextStyle } from 'react-native';

const base: TextStyle = {
  fontFamily: 'System',
  color: '#18181B',
};

export const typography = {
  display: {
    ...base,
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  h1: {
    ...base,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 38,
    letterSpacing: -0.4,
  },
  h2: {
    ...base,
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    ...base,
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  h4: {
    ...base,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: -0.1,
  },
  title: {
    ...base,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    letterSpacing: 0,
  },
  subtitle: {
    ...base,
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 22,
    letterSpacing: 0,
  },
  body: {
    ...base,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: 0,
  },
  small: {
    ...base,
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: 0,
  },
  caption: {
    ...base,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  muted: {
    ...base,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: 0,
    color: '#71717A',
  },
  label: {
    ...base,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    letterSpacing: 0.2,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
