import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface NavItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

export interface NavigationBarProps {
  items: NavItem[];
  activeKey: string;
  onTabPress: (key: string) => void;
}

export const NavigationBar = memo(function NavigationBar({
  items,
  activeKey,
  onTabPress,
}: NavigationBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: insets.bottom + 8,
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
      ]}>
      {items.map(item => {
        const active = item.key === activeKey;
        return (
          <Pressable
            key={item.key}
            onPress={() => onTabPress(item.key)}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}>
            {item.icon}
            <Text
              variant="caption"
              style={{
                color: active ? theme.colors.primary : theme.colors.mutedForeground,
                fontWeight: active ? '600' : '400',
              }}>
              {item.label}
            </Text>
            {item.badge ? (
              <View style={[styles.badge, { backgroundColor: theme.colors.destructive }]}>
                <Text variant="caption" style={{ color: '#fff', fontSize: 9 }}>
                  {item.badge}
                </Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 44,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: '25%',
    borderRadius: 8,
    paddingHorizontal: 4,
    minWidth: 16,
    alignItems: 'center',
  },
});
