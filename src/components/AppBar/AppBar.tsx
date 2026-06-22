import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../Badge';
import { Text } from '../Text';

export interface AppBarProps {
  title: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  notificationCount?: number;
  transparent?: boolean;
}

export const AppBar = memo(function AppBar({
  title,
  subtitle,
  leftAction,
  rightAction,
  notificationCount,
  transparent = false,
}: AppBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          paddingTop: insets.top + 8,
          backgroundColor: transparent ? 'transparent' : theme.colors.card,
          borderBottomColor: theme.colors.border,
        },
        !transparent && styles.border,
      ]}>
      <View style={styles.left}>{leftAction}</View>
      <View style={styles.center}>
        <Text variant="title" numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" muted numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>
        {notificationCount ? (
          <View style={styles.notification}>
            {rightAction}
            <Badge variant="destructive" size="sm">
              {notificationCount > 99 ? '99+' : notificationCount}
            </Badge>
          </View>
        ) : (
          rightAction
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, minHeight: 44 },
  border: { borderBottomWidth: StyleSheet.hairlineWidth },
  left: { width: 48, alignItems: 'flex-start' },
  center: { flex: 1, alignItems: 'center', gap: 2 },
  right: { width: 48, alignItems: 'flex-end' },
  notification: { position: 'relative' },
});
