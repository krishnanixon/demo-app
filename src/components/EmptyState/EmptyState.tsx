import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../Button';
import { Text } from '../Text';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = memo(function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View style={styles.container} accessibilityRole="text">
      {icon ? <View style={styles.icon}>{icon}</View> : (
        <View style={[styles.placeholder, { backgroundColor: theme.colors.muted, borderRadius: theme.radius.full }]} />
      )}
      <Text variant="h4" style={styles.title}>
        {title}
      </Text>
      {description ? (
        <Text variant="muted" muted style={styles.description}>
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button variant="default" size="md" onPress={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  icon: { marginBottom: 8 },
  placeholder: { width: 64, height: 64, marginBottom: 8 },
  title: { textAlign: 'center' },
  description: { textAlign: 'center', maxWidth: 280 },
});
