import React, { memo, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

export const Progress = memo(function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  variant = 'default',
  size = 'md',
}: ProgressProps) {
  const theme = useTheme();
  const progress = useSharedValue(0);
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  const height = size === 'lg' ? 10 : size === 'md' ? 8 : 6;

  useEffect(() => {
    progress.value = withTiming(percent / 100, { duration: 400 });
  }, [percent, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    flex: progress.value,
  }));

  const spacerStyle = useAnimatedStyle(() => ({
    flex: 1 - progress.value,
  }));

  const colorMap = {
    default: theme.colors.primary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    destructive: theme.colors.destructive,
  };

  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityValue={{ now: value, max }}>
      {label || showValue ? (
        <View style={styles.header}>
          {label ? <Text variant="label">{label}</Text> : <View />}
          {showValue ? <Text variant="caption" muted>{Math.round(percent)}%</Text> : null}
        </View>
      ) : null}
      <View style={[styles.track, { height, backgroundColor: theme.colors.muted, borderRadius: height }]}>
        <Animated.View
          style={[
            fillStyle,
            {
              height,
              backgroundColor: colorMap[variant],
              borderRadius: height,
            },
          ]}
        />
        <Animated.View style={spacerStyle} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { gap: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { overflow: 'hidden', width: '100%', flexDirection: 'row' },
});
