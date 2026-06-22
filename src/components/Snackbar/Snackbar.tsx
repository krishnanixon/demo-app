import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SlideUp } from '../../animations';
import { useTheme } from '../../hooks/useTheme';
import type { FeedbackVariant } from '../../types/theme';
import { Text } from '../Text';

export interface SnackbarProps {
  visible: boolean;
  message: string;
  variant?: FeedbackVariant;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export const Snackbar = memo(function Snackbar({
  visible,
  message,
  variant = 'info',
  actionLabel,
  onAction,
  onDismiss,
}: SnackbarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  const bg = theme.colors.foreground;
  const fg = theme.colors.background;

  return (
    <Animated.View
      entering={SlideUp}
      style={[
        styles.container,
        {
          bottom: insets.bottom + 16,
          backgroundColor: bg,
          borderRadius: theme.radius.md,
          ...theme.shadows.lg,
        },
      ]}>
      <Text variant="body" style={{ color: fg, flex: 1 }}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text variant="label" style={{ color: theme.colors.accent }}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
      {onDismiss ? (
        <Pressable onPress={onDismiss} hitSlop={8} accessibilityLabel="Dismiss">
          <Text variant="caption" style={{ color: fg }}>
            ✕
          </Text>
        </Pressable>
      ) : null}
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 48,
  },
});
