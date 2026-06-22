import React, { memo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize, ComponentVariant } from '../../types/theme';
import { getVariantColors } from '../../utils/variants';
import { Text } from '../Text';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: ComponentVariant;
  size?: ComponentSize;
  dot?: boolean;
  style?: ViewStyle;
}

/**
 * Status badge for labels and counts.
 */
export const Badge = memo(function Badge({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
  style,
}: BadgeProps) {
  const theme = useTheme();
  const colors = getVariantColors(variant, theme.colors);
  const fontSize = size === 'lg' ? 13 : size === 'md' ? 12 : 11;
  const paddingH = size === 'lg' ? 10 : size === 'md' ? 8 : 6;
  const paddingV = size === 'lg' ? 4 : 3;

  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          { backgroundColor: colors.bg, width: 8, height: 8, borderRadius: 4 },
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: variant === 'outline' ? 'transparent' : colors.bg,
          borderColor: colors.border,
          borderWidth: variant === 'outline' ? 1 : 0,
          paddingHorizontal: paddingH,
          paddingVertical: paddingV,
          borderRadius: theme.radius.full,
        },
        style,
      ]}>
      <Text variant="caption" style={{ color: colors.text, fontSize, fontWeight: '500' }}>
        {children}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start' },
  dot: {},
});
