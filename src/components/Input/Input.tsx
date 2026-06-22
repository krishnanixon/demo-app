import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { inputSizes } from '../../theme/sizes';
import { Text } from '../Text';
import { ensureMinTouchTarget } from '../../utils/helpers';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  success?: boolean;
  size?: ComponentSize;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  clearable?: boolean;
  containerStyle?: ViewStyle;
}

/**
 * Text input with label, validation states, and adornments.
 *
 * @example
 * <Input label="Email" placeholder="Enter email" size="md" />
 */
export const Input = memo(function Input({
  label,
  helperText,
  errorText,
  success = false,
  size = 'md',
  prefix,
  suffix,
  clearable = false,
  containerStyle,
  value,
  onChangeText,
  editable = true,
  secureTextEntry,
  ...props
}: InputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const sizeConfig = inputSizes[size];
  const hasError = Boolean(errorText);
  const isSuccess = success && !hasError;

  const borderColor = useMemo(() => {
    if (hasError) return theme.colors.destructive;
    if (isSuccess) return theme.colors.success;
    if (focused) return theme.colors.ring;
    return theme.colors.input;
  }, [hasError, isSuccess, focused, theme.colors]);

  const handleClear = useCallback(() => {
    onChangeText?.('');
  }, [onChangeText]);

  const showPasswordToggle = secureTextEntry !== undefined;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text variant="label" style={styles.label}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputContainer,
          {
            borderColor,
            backgroundColor: editable ? theme.colors.background : theme.colors.muted,
            borderRadius: theme.radius.md,
            minHeight: ensureMinTouchTarget(sizeConfig.height),
            paddingHorizontal: sizeConfig.paddingHorizontal,
          },
          focused && styles.focused,
        ]}>
        {prefix ? <View style={styles.adornment}>{prefix}</View> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          secureTextEntry={isSecure}
          placeholderTextColor={theme.colors.mutedForeground}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            styles.input,
            {
              color: theme.colors.foreground,
              fontSize: sizeConfig.fontSize,
            },
          ]}
          accessibilityLabel={label}
          {...props}
        />
        {clearable && value ? (
          <Pressable onPress={handleClear} hitSlop={8} accessibilityLabel="Clear input">
            <Text variant="caption" muted>
              ✕
            </Text>
          </Pressable>
        ) : null}
        {showPasswordToggle ? (
          <Pressable
            onPress={() => setIsSecure(!isSecure)}
            hitSlop={8}
            accessibilityLabel={isSecure ? 'Show password' : 'Hide password'}>
            <Text variant="caption" muted>
              {isSecure ? 'Show' : 'Hide'}
            </Text>
          </Pressable>
        ) : null}
        {suffix ? <View style={styles.adornment}>{suffix}</View> : null}
      </View>
      {errorText ? (
        <Text variant="caption" style={{ color: theme.colors.destructive }}>
          {errorText}
        </Text>
      ) : helperText ? (
        <Text variant="caption" muted>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { marginBottom: 2 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    gap: 8,
  },
  focused: { borderWidth: 1.5 },
  input: { flex: 1, paddingVertical: 8 },
  adornment: { alignItems: 'center', justifyContent: 'center' },
});
