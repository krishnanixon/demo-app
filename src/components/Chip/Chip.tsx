import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  size?: ComponentSize;
  icon?: React.ReactNode;
}

/**
 * Selectable chip for filters and tags.
 */
export const Chip = memo(function Chip({
  label,
  selected = false,
  onPress,
  onRemove,
  size = 'md',
  icon,
}: ChipProps) {
  const theme = useTheme();
  const fontSize = size === 'lg' ? 14 : size === 'md' ? 13 : 12;
  const paddingH = size === 'lg' ? 14 : size === 'md' ? 12 : 10;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? theme.colors.primary : theme.colors.secondary,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.full,
          paddingHorizontal: paddingH,
          paddingVertical: size === 'lg' ? 8 : 6,
        },
      ]}>
      {icon}
      <Text
        variant="label"
        style={{
          color: selected ? theme.colors.primaryForeground : theme.colors.foreground,
          fontSize,
        }}>
        {label}
      </Text>
      {onRemove ? (
        <Pressable onPress={onRemove} hitSlop={6} accessibilityLabel={`Remove ${label}`}>
          <Text variant="caption" style={{ color: theme.colors.mutedForeground }}>
            ✕
          </Text>
        </Pressable>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
});
