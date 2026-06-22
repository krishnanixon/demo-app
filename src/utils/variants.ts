import type { TextStyle, ViewStyle } from 'react-native';
import type { ComponentSize, ComponentVariant } from '../types/theme';

type StyleRecord = Record<string, ViewStyle | TextStyle>;

export interface VariantConfig<
  V extends StyleRecord,
  S extends StyleRecord = Record<string, never>,
> {
  base?: ViewStyle | TextStyle;
  variants: V;
  sizes?: S;
  defaultVariants?: {
    [K in keyof V]?: keyof V[K];
  } & {
    [K in keyof S]?: keyof S[K];
  };
}

export type VariantProps<V extends StyleRecord, S extends StyleRecord> = {
  [K in keyof V]?: keyof V[K];
} & {
  [K in keyof S]?: keyof S[K];
};

/**
 * Class Variance Authority-style utility for React Native.
 * Resolves variant and size props into style arrays.
 */
export function cva<
  V extends StyleRecord,
  S extends StyleRecord = Record<string, never>,
>(config: VariantConfig<V, S>) {
  const { base, variants, sizes, defaultVariants } = config;

  return (
    props: VariantProps<V, S> & { style?: ViewStyle | TextStyle },
  ): (ViewStyle | TextStyle)[] => {
    const resolved: (ViewStyle | TextStyle)[] = [];

    if (base) {
      resolved.push(base);
    }

    for (const key of Object.keys(variants) as (keyof V)[]) {
      const value =
        (props[key] as keyof V[typeof key] | undefined) ??
        (defaultVariants?.[key] as keyof V[typeof key] | undefined);
      const variantStyles = variants[key] as Record<string, ViewStyle | TextStyle>;
      if (value && variantStyles[value as string]) {
        resolved.push(variantStyles[value as string]);
      }
    }

    if (sizes) {
      for (const key of Object.keys(sizes) as (keyof S)[]) {
        const value =
          (props[key] as keyof S[typeof key] | undefined) ??
          (defaultVariants?.[key] as keyof S[typeof key] | undefined);
        const sizeStyles = sizes[key] as Record<string, ViewStyle | TextStyle>;
        if (value && sizeStyles[value as string]) {
          resolved.push(sizeStyles[value as string]);
        }
      }
    }

    if (props.style) {
      resolved.push(props.style);
    }

    return resolved;
  };
}

/** Shared variant color resolver for interactive components. */
export function getVariantColors(
  variant: ComponentVariant,
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    destructive: string;
    destructiveForeground: string;
    success: string;
    successForeground: string;
    warning: string;
    warningForeground: string;
    border: string;
    foreground: string;
    muted: string;
  },
) {
  switch (variant) {
    case 'default':
      return { bg: colors.primary, text: colors.primaryForeground, border: colors.primary };
    case 'secondary':
      return { bg: colors.secondary, text: colors.secondaryForeground, border: colors.secondary };
    case 'outline':
      return { bg: 'transparent', text: colors.foreground, border: colors.border };
    case 'ghost':
      return { bg: 'transparent', text: colors.foreground, border: 'transparent' };
    case 'link':
      return { bg: 'transparent', text: colors.primary, border: 'transparent' };
    case 'destructive':
      return { bg: colors.destructive, text: colors.destructiveForeground, border: colors.destructive };
    case 'success':
      return { bg: colors.success, text: colors.successForeground, border: colors.success };
    case 'warning':
      return { bg: colors.warning, text: colors.warningForeground, border: colors.warning };
    default:
      return { bg: colors.primary, text: colors.primaryForeground, border: colors.primary };
  }
}

/** Map component size to height multiplier. */
export function getSizeHeight(size: ComponentSize): number {
  const map = { sm: 32, md: 40, lg: 48 };
  return map[size];
}
