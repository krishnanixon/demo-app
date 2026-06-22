import React, { memo, useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { usePressScale } from '../../animations';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize, ComponentVariant } from '../../types/theme';
import { componentSizes } from '../../theme/sizes';
import { getVariantColors } from '../../utils/variants';
import { ensureMinTouchTarget, getHitSlop } from '../../utils/helpers';
import { Text } from '../Text';

export interface ButtonProps {
  /** Button label */
  children: React.ReactNode;
  /** Visual variant */
  variant?: ComponentVariant;
  /** Size preset */
  size?: ComponentSize;
  /** Loading state */
  loading?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Full width button */
  fullWidth?: boolean;
  /** Left icon slot */
  leftIcon?: React.ReactNode;
  /** Right icon slot */
  rightIcon?: React.ReactNode;
  /** Press handler */
  onPress?: () => void;
  /** Accessibility label */
  accessibilityLabel?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
}

/**
 * Enterprise button with variants, sizes, loading, and press animations.
 *
 * @example
 * <Button variant="default" size="md" leftIcon={<Icon />}>Save</Button>
 */
export const Button = memo(function Button({
  children,
  variant = 'default',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  onPress,
  accessibilityLabel,
  style,
  testID,
}: ButtonProps) {
  const theme = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();
  const sizeConfig = componentSizes[size];
  const colors = getVariantColors(variant, theme.colors);
  const isDisabled = disabled || loading;

  const containerStyle = useMemo<ViewStyle>(
    () => ({
      backgroundColor:
        variant === 'ghost' || variant === 'link' || variant === 'outline'
          ? colors.bg
          : colors.bg,
      borderColor: colors.border,
      borderWidth: variant === 'outline' ? 1 : 0,
      borderRadius: theme.radius.md,
      height: ensureMinTouchTarget(sizeConfig.height),
      paddingHorizontal: sizeConfig.paddingHorizontal,
      opacity: isDisabled ? 0.5 : 1,
      width: fullWidth ? '100%' : undefined,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: sizeConfig.gap,
    }),
    [variant, colors, theme.radius.md, sizeConfig, isDisabled, fullWidth],
  );

  const textColor =
    variant === 'link' ? theme.colors.primary : colors.text;

  const handlePress = useCallback(() => {
    if (!isDisabled && onPress) {
      onPress();
    }
  }, [isDisabled, onPress]);

  return (
    <Animated.View style={[animatedStyle, fullWidth && styles.fullWidth]}>
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? (typeof children === 'string' ? children : undefined)}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        hitSlop={getHitSlop(sizeConfig.height)}
        style={({ pressed }) => [
          containerStyle,
          pressed && !isDisabled && variant !== 'link' && styles.pressed,
          style,
        ]}>
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : (
          <>
            {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
            <Text
              variant="label"
              style={{
                color: textColor,
                fontSize: sizeConfig.fontSize,
                textDecorationLine: variant === 'link' ? 'underline' : 'none',
              }}>
              {children}
            </Text>
            {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  fullWidth: { width: '100%' },
  icon: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.85 },
});
