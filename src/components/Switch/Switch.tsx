import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';

export interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  size?: ComponentSize;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Switch = memo(function Switch({
  value,
  onValueChange,
  disabled = false,
  size = 'md',
}: SwitchProps) {
  const theme = useTheme();
  const progress = useSharedValue(value ? 1 : 0);
  const trackW = size === 'lg' ? 52 : size === 'md' ? 44 : 38;
  const trackH = size === 'lg' ? 28 : size === 'md' ? 24 : 22;
  const thumbSize = trackH - 4;

  const toggle = useCallback(() => {
    if (!disabled) {
      const next = !value;
      progress.value = withSpring(next ? 1 : 0, { damping: 15 });
      onValueChange(next);
    }
  }, [disabled, value, onValueChange, progress]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [theme.colors.muted, theme.colors.primary],
    ),
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * (trackW - thumbSize - 4) }],
  }));

  return (
    <AnimatedPressable
      onPress={toggle}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      style={[
        styles.track,
        trackStyle,
        { width: trackW, height: trackH, borderRadius: trackH / 2, opacity: disabled ? 0.5 : 1 },
      ]}>
      <Animated.View
        style={[
          styles.thumb,
          thumbStyle,
          {
            width: thumbSize,
            height: thumbSize,
            borderRadius: thumbSize / 2,
            backgroundColor: theme.colors.primaryForeground,
          },
        ]}
      />
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  track: { justifyContent: 'center', padding: 2 },
  thumb: { position: 'absolute', left: 2 },
});
