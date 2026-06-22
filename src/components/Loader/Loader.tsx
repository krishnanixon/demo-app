import React, { memo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface LoaderProps {
  size?: ComponentSize;
  label?: string;
  fullScreen?: boolean;
}

export const Loader = memo(function Loader({
  size = 'md',
  label,
  fullScreen = false,
}: LoaderProps) {
  const theme = useTheme();
  const indicatorSize = size === 'lg' ? 'large' : 'small';

  const content = (
    <View style={styles.content}>
      <ActivityIndicator size={indicatorSize} color={theme.colors.primary} />
      {label ? (
        <Text variant="muted" muted>
          {label}
        </Text>
      ) : null}
    </View>
  );

  if (fullScreen) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: theme.colors.background }]}>
        {content}
      </View>
    );
  }

  return content;
});

const styles = StyleSheet.create({
  content: { alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
  fullScreen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
