import React, { memo } from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
  type TextStyle,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { TypographyVariant } from '../../theme/typography';

export interface TextProps extends RNTextProps {
  /** Typography variant from the design system */
  variant?: TypographyVariant;
  /** Muted foreground color */
  muted?: boolean;
  /** Semantic color override */
  color?: string;
  /** Font weight override */
  weight?: TextStyle['fontWeight'];
}

/**
 * Typography component using design system tokens.
 *
 * @example
 * <Text variant="h1">Dashboard</Text>
 * <Text variant="muted" muted>Last updated 2 min ago</Text>
 */
export const Text = memo(function Text({
  variant = 'body',
  muted = false,
  color,
  weight,
  style,
  children,
  ...props
}: TextProps) {
  const theme = useTheme();
  const variantStyle = theme.typography[variant];

  return (
    <RNText
      accessibilityRole={variant.startsWith('h') ? 'header' : 'text'}
      style={[
        variantStyle,
        muted && { color: theme.colors.mutedForeground },
        color ? { color } : null,
        weight ? { fontWeight: weight } : null,
        style,
      ]}
      {...props}>
      {children}
    </RNText>
  );
});

export const textStyles = StyleSheet.create({});
