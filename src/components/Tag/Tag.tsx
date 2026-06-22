import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface TagProps {
  label: string;
  color?: string;
}

/** Simple read-only tag label. */
export const Tag = memo(function Tag({ label, color }: TagProps) {
  const theme = useTheme();
  const bg = color ?? theme.colors.muted;

  return (
    <View style={[styles.tag, { backgroundColor: bg, borderRadius: theme.radius.sm }]}>
      <Text variant="caption" style={{ fontWeight: '500' }}>
        {label}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  tag: { paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
});
