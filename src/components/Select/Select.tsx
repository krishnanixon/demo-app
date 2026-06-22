import React, { memo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  size?: ComponentSize;
  disabled?: boolean;
}

export const Select = memo(function Select({
  options,
  value,
  onValueChange,
  placeholder = 'Select...',
  label,
  size = 'md',
  disabled = false,
}: SelectProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value);
  const height = size === 'lg' ? 52 : size === 'md' ? 44 : 36;

  return (
    <View style={styles.wrapper}>
      {label ? <Text variant="label">{label}</Text> : null}
      <Pressable
        onPress={() => !disabled && setOpen(true)}
        disabled={disabled}
        accessibilityRole="button"
        style={[
          styles.trigger,
          {
            borderColor: theme.colors.input,
            borderRadius: theme.radius.md,
            height,
            backgroundColor: disabled ? theme.colors.muted : theme.colors.background,
            opacity: disabled ? 0.6 : 1,
          },
        ]}>
        <Text variant="body" muted={!selected}>
          {selected?.label ?? placeholder}
        </Text>
        <Text variant="caption" muted>
          ▼
        </Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={[styles.menu, { backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, ...theme.shadows.lg }]}>
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.option}
                  onPress={() => {
                    onValueChange(item.value);
                    setOpen(false);
                  }}>
                  <Text variant="body" weight={item.value === value ? '600' : '400'}>
                    {item.label}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    borderWidth: 1,
  },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
  menu: { maxHeight: 300, overflow: 'hidden' },
  option: { paddingHorizontal: 16, paddingVertical: 14, minHeight: 44 },
});
