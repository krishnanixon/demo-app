import React, { memo, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface DropdownItem {
  label: string;
  value: string;
  destructive?: boolean;
  icon?: React.ReactNode;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  onSelect: (value: string) => void;
}

export const Dropdown = memo(function Dropdown({ trigger, items, onSelect }: DropdownProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Pressable onPress={() => setOpen(true)} accessibilityRole="button">
        {trigger}
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View
            style={[
              styles.menu,
              {
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius.lg,
                borderColor: theme.colors.border,
                ...theme.shadows.lg,
              },
            ]}>
            {items.map(item => (
              <Pressable
                key={item.value}
                style={styles.item}
                onPress={() => {
                  onSelect(item.value);
                  setOpen(false);
                }}>
                {item.icon}
                <Text
                  variant="body"
                  style={{
                    color: item.destructive ? theme.colors.destructive : theme.colors.foreground,
                  }}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
});

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'flex-start', alignItems: 'flex-end', padding: 16, paddingTop: 60 },
  menu: { minWidth: 180, borderWidth: 1, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12, minHeight: 44 },
});
