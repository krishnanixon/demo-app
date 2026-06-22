import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Input, type InputProps } from '../Input';

export interface SearchInputProps extends Omit<InputProps, 'prefix' | 'clearable'> {
  onSearch?: (query: string) => void;
  onClear?: () => void;
}

/**
 * Search input with clear and search actions.
 */
export const SearchInput = memo(function SearchInput({
  value,
  onChangeText,
  onSearch,
  onClear,
  placeholder = 'Search...',
  ...props
}: SearchInputProps) {
  const handleClear = useCallback(() => {
    onChangeText?.('');
    onClear?.();
  }, [onChangeText, onClear]);

  const handleSubmit = useCallback(() => {
    if (value) {
      onSearch?.(String(value));
    }
  }, [value, onSearch]);

  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      clearable
      returnKeyType="search"
      onSubmitEditing={handleSubmit}
      prefix={
        <View style={styles.icon}>
          <SearchIcon />
        </View>
      }
      suffix={
        onSearch ? (
          <Pressable onPress={handleSubmit} hitSlop={8} accessibilityLabel="Search">
            <SearchIcon />
          </Pressable>
        ) : undefined
      }
      {...props}
    />
  );
});

function SearchIcon() {
  return (
    <View style={styles.searchDot}>
      <View style={styles.searchCircle} />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  searchDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5, borderColor: '#71717A' },
  searchCircle: {},
});
