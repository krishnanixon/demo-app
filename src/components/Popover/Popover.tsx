import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface PopoverProps {
  trigger: React.ReactNode;
  content: React.ReactNode;
}

export const Popover = memo(function Popover({ trigger, content }: PopoverProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable onPress={() => setOpen(!open)} accessibilityRole="button">
        {trigger}
      </Pressable>
      {open ? (
        <View
          style={[
            styles.popover,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.lg,
              ...theme.shadows.lg,
            },
          ]}>
          {content}
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  popover: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: 8,
    padding: 12,
    minWidth: 160,
    borderWidth: 1,
    zIndex: 100,
  },
});
