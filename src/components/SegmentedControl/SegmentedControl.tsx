import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface SegmentedControlProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  size?: ComponentSize;
  fullWidth?: boolean;
}

export const SegmentedControl = memo(function SegmentedControl({
  options,
  value,
  onChange,
  size = 'md',
  fullWidth = false,
}: SegmentedControlProps) {
  const theme = useTheme();
  const padding = size === 'lg' ? 4 : 3;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.muted,
          borderRadius: theme.radius.md,
          padding,
        },
        fullWidth && styles.fullWidth,
      ]}>
      {options.map(option => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[
              styles.segment,
              selected && {
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius.sm,
                ...theme.shadows.sm,
              },
              fullWidth && styles.flex,
            ]}>
            <Text
              variant="label"
              style={{
                color: selected ? theme.colors.foreground : theme.colors.mutedForeground,
                fontSize: size === 'lg' ? 14 : size === 'md' ? 13 : 12,
              }}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row' },
  fullWidth: { width: '100%' },
  segment: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  flex: { flex: 1 },
});
