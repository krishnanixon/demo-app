import React, { memo } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { inputSizes } from '../../theme/sizes';
import { Text } from '../Text';

export interface TextareaProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  size?: ComponentSize;
  rows?: number;
}

/**
 * Multi-line text input for longer content.
 */
export const Textarea = memo(function Textarea({
  label,
  helperText,
  errorText,
  size = 'md',
  rows = 4,
  editable = true,
  ...props
}: TextareaProps) {
  const theme = useTheme();
  const sizeConfig = inputSizes[size];
  const minHeight = rows * 22 + 16;

  return (
    <View style={styles.wrapper}>
      {label ? <Text variant="label">{label}</Text> : null}
      <TextInput
        multiline
        textAlignVertical="top"
        editable={editable}
        placeholderTextColor={theme.colors.mutedForeground}
        style={[
          styles.textarea,
          {
            borderColor: errorText ? theme.colors.destructive : theme.colors.input,
            backgroundColor: editable ? theme.colors.background : theme.colors.muted,
            color: theme.colors.foreground,
            fontSize: sizeConfig.fontSize,
            borderRadius: theme.radius.md,
            minHeight,
            padding: sizeConfig.paddingHorizontal,
          },
        ]}
        accessibilityLabel={label}
        {...props}
      />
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
  textarea: { borderWidth: 1 },
});
