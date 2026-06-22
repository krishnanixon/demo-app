import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface ListItemProps {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  onPress?: () => void;
  destructive?: boolean;
}

export const ListItem = memo(function ListItem({
  title,
  subtitle,
  left,
  right,
  onPress,
  destructive = false,
}: ListItemProps) {
  const theme = useTheme();
  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper
      onPress={onPress}
      style={styles.item}
      accessibilityRole={onPress ? 'button' : 'none'}>
      {left ? <View style={styles.left}>{left}</View> : null}
      <View style={styles.content}>
        <Text
          variant="body"
          style={{ color: destructive ? theme.colors.destructive : theme.colors.foreground }}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" muted>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right ? <View style={styles.right}>{right}</View> : null}
    </Wrapper>
  );
});

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 44,
    gap: 12,
  },
  left: {},
  content: { flex: 1, gap: 2 },
  right: {},
});
