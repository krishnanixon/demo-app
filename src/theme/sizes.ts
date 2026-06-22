import type { ComponentSize } from '../types/theme';

export const componentSizes = {
  sm: {
    height: 32,
    paddingHorizontal: 12,
    fontSize: 13,
    iconSize: 16,
    gap: 6,
  },
  md: {
    height: 40,
    paddingHorizontal: 16,
    fontSize: 14,
    iconSize: 18,
    gap: 8,
  },
  lg: {
    height: 48,
    paddingHorizontal: 20,
    fontSize: 16,
    iconSize: 20,
    gap: 10,
  },
} as const satisfies Record<
  ComponentSize,
  {
    height: number;
    paddingHorizontal: number;
    fontSize: number;
    iconSize: number;
    gap: number;
  }
>;

export const inputSizes = {
  sm: { height: 36, paddingHorizontal: 12, fontSize: 13 },
  md: { height: 44, paddingHorizontal: 14, fontSize: 14 },
  lg: { height: 52, paddingHorizontal: 16, fontSize: 16 },
} as const;

export const cardSizes = {
  compact: { padding: 12, gap: 8 },
  default: { padding: 16, gap: 12 },
  comfortable: { padding: 20, gap: 16 },
} as const;
