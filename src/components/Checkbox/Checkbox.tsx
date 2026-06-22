import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { ensureMinTouchTarget } from '../../utils/helpers';
import { Text } from '../Text';

export interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: ComponentSize;
}

export const Checkbox = memo(function Checkbox({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  size = 'md',
}: CheckboxProps) {
  const theme = useTheme();
  const boxSize = size === 'lg' ? 22 : size === 'md' ? 20 : 18;

  const toggle = useCallback(() => {
    if (!disabled) onCheckedChange(!checked);
  }, [checked, disabled, onCheckedChange]);

  return (
    <Pressable
      onPress={toggle}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      style={[styles.row, { opacity: disabled ? 0.5 : 1 }]}>
      <View
        style={[
          styles.box,
          {
            width: ensureMinTouchTarget(boxSize),
            height: ensureMinTouchTarget(boxSize),
            borderRadius: theme.radius.sm,
            borderColor: checked ? theme.colors.primary : theme.colors.border,
            backgroundColor: checked ? theme.colors.primary : 'transparent',
          },
        ]}>
        {checked ? (
          <Text style={{ color: theme.colors.primaryForeground, fontSize: 12 }}>✓</Text>
        ) : null}
      </View>
      {label ? <Text variant="body">{label}</Text> : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  box: { borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
