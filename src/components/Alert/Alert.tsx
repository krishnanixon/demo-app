import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { FeedbackVariant } from '../../types/theme';
import { Text } from '../Text';

export interface AlertProps {
  title: string;
  description?: string;
  variant?: FeedbackVariant;
}

const variantIcons: Record<FeedbackVariant, string> = {
  success: '✓',
  error: '!',
  warning: '⚠',
  info: 'i',
};

export const Alert = memo(function Alert({
  title,
  description,
  variant = 'info',
}: AlertProps) {
  const theme = useTheme();
  const colorMap: Record<FeedbackVariant, string> = {
    success: theme.colors.success,
    error: theme.colors.destructive,
    warning: theme.colors.warning,
    info: theme.colors.ring,
  };

  return (
    <View
      style={[
        styles.alert,
        {
          borderColor: colorMap[variant],
          backgroundColor: theme.colors.muted,
          borderRadius: theme.radius.md,
        },
      ]}
      accessibilityRole="alert">
      <View style={[styles.icon, { backgroundColor: colorMap[variant] }]}>
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>
          {variantIcons[variant]}
        </Text>
      </View>
      <View style={styles.content}>
        <Text variant="title">{title}</Text>
        {description ? (
          <Text variant="muted" muted>
            {description}
          </Text>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  alert: { flexDirection: 'row', padding: 14, borderWidth: 1, gap: 12 },
  icon: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, gap: 4 },
});
