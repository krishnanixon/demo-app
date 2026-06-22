import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

export const Tooltip = memo(function Tooltip({ content, children }: TooltipProps) {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <Pressable
        onPressIn={() => setVisible(true)}
        onPressOut={() => setVisible(false)}
        accessibilityHint={content}>
        {children}
      </Pressable>
      {visible ? (
        <View
          style={[
            styles.tooltip,
            {
              backgroundColor: theme.colors.foreground,
              borderRadius: theme.radius.sm,
            },
          ]}>
          <Text variant="caption" style={{ color: theme.colors.background }}>
            {content}
          </Text>
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  tooltip: {
    position: 'absolute',
    bottom: '100%',
    left: '50%',
    transform: [{ translateX: -50 }],
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 6,
    maxWidth: 200,
  },
});
