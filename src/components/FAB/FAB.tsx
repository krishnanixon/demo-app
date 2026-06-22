import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { usePressScale } from '../../animations';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';

export interface FABProps {
  icon: React.ReactNode;
  onPress: () => void;
  size?: ComponentSize;
  accessibilityLabel?: string;
}

export const FAB = memo(function FAB({
  icon,
  onPress,
  size = 'lg',
  accessibilityLabel = 'Action',
}: FABProps) {
  const theme = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressScale(0.92);
  const dimension = size === 'lg' ? 56 : size === 'md' ? 48 : 40;

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={[
          styles.fab,
          {
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
            backgroundColor: theme.colors.primary,
            ...theme.shadows.lg,
          },
        ]}>
        {icon}
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', bottom: 24, right: 24 },
  fab: { alignItems: 'center', justifyContent: 'center' },
});
