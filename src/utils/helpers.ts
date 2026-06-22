import { Platform } from 'react-native';
import type { StyleValue } from '../types/theme';

/** Merge style objects, filtering undefined values. */
export function cn(...styles: StyleValue[]): StyleValue[] {
  return styles.filter(Boolean) as StyleValue[];
}

/** Ensure minimum touch target size for accessibility. */
export function ensureMinTouchTarget(size: number): number {
  return Math.max(size, 44);
}

/** Platform-aware hit slop for small interactive elements. */
export function getHitSlop(size: number) {
  const padding = Math.max(0, (44 - size) / 2);
  return { top: padding, bottom: padding, left: padding, right: padding };
}

/** Generate a stable unique id for accessibility. */
let idCounter = 0;
export function generateId(prefix = 'ui'): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/** Check if running on iOS. */
export const isIOS = Platform.OS === 'ios';

/** Check if running on Android. */
export const isAndroid = Platform.OS === 'android';

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
