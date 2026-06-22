import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface DividerProps {
  label?: string;
  vertical?: boolean;
}

/** Horizontal or vertical divider with optional label. */
export const Divider = memo(function Divider({ label, vertical = false }: DividerProps) {
  const theme = useTheme();

  if (vertical) {
    return (
      <View
        style={[styles.vertical, { backgroundColor: theme.colors.border }]}
        accessibilityRole="none"
      />
    );
  }

  if (label) {
    return (
      <View style={styles.labeled}>
        <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
        <Text variant="caption" muted>
          {label}
        </Text>
        <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
      </View>
    );
  }

  return (
    <View
      style={[styles.horizontal, { backgroundColor: theme.colors.border }]}
      accessibilityRole="none"
    />
  );
});

const styles = StyleSheet.create({
  horizontal: { height: StyleSheet.hairlineWidth, width: '100%' },
  vertical: { width: StyleSheet.hairlineWidth, height: '100%' },
  labeled: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
});
