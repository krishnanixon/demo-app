import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { FeedbackVariant } from '../../types/theme';
import { Text } from '../Text';

export interface NotificationItemProps {
  title: string;
  message: string;
  timestamp: string;
  read?: boolean;
  variant?: FeedbackVariant;
  onPress?: () => void;
}

export const NotificationItem = memo(function NotificationItem({
  title,
  message,
  timestamp,
  read = false,
  variant = 'info',
  onPress,
}: NotificationItemProps) {
  const theme = useTheme();
  const dotColor = {
    success: theme.colors.success,
    error: theme.colors.destructive,
    warning: theme.colors.warning,
    info: theme.colors.ring,
  }[variant];

  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper
      onPress={onPress}
      style={[
        styles.item,
        {
          backgroundColor: read ? 'transparent' : theme.colors.muted,
          borderRadius: theme.radius.md,
        },
      ]}
      accessibilityRole={onPress ? 'button' : 'none'}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="title" weight={read ? '400' : '600'}>
            {title}
          </Text>
          <Text variant="caption" muted>
            {timestamp}
          </Text>
        </View>
        <Text variant="muted" muted numberOfLines={2}>
          {message}
        </Text>
      </View>
    </Wrapper>
  );
});

const styles = StyleSheet.create({
  item: { flexDirection: 'row', padding: 12, gap: 12, minHeight: 44 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  content: { flex: 1, gap: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
