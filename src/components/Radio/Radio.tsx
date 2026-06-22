import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface RadioProps {
  selected: boolean;
  onSelect: () => void;
  label?: string;
  disabled?: boolean;
  size?: ComponentSize;
}

export const Radio = memo(function Radio({
  selected,
  onSelect,
  label,
  disabled = false,
  size = 'md',
}: RadioProps) {
  const theme = useTheme();
  const outer = size === 'lg' ? 22 : size === 'md' ? 20 : 18;
  const inner = outer * 0.5;

  const handlePress = useCallback(() => {
    if (!disabled) onSelect();
  }, [disabled, onSelect]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      style={[styles.row, { opacity: disabled ? 0.5 : 1 }]}>
      <View
        style={[
          styles.outer,
          {
            width: outer,
            height: outer,
            borderRadius: outer / 2,
            borderColor: selected ? theme.colors.primary : theme.colors.border,
          },
        ]}>
        {selected ? (
          <View
            style={{
              width: inner,
              height: inner,
              borderRadius: inner / 2,
              backgroundColor: theme.colors.primary,
            }}
          />
        ) : null}
      </View>
      {label ? <Text variant="body">{label}</Text> : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  outer: { borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
