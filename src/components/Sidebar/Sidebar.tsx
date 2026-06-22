import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { Avatar } from '../Avatar';
import { Text } from '../Text';

export interface SidebarItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

export interface SidebarProps {
  items: SidebarItem[];
  activeKey: string;
  onItemPress: (key: string) => void;
  userName?: string;
  userRole?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Sidebar = memo(function Sidebar({
  items,
  activeKey,
  onItemPress,
  userName,
  userRole,
  header,
  footer,
}: SidebarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.sidebar,
        {
          backgroundColor: theme.colors.card,
          borderRightColor: theme.colors.border,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 16,
        },
      ]}>
      {header}
      {userName ? (
        <View style={[styles.user, { borderBottomColor: theme.colors.border }]}>
          <Avatar name={userName} size="md" />
          <View>
            <Text variant="title">{userName}</Text>
            {userRole ? (
              <Text variant="caption" muted>
                {userRole}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}
      <ScrollView style={styles.nav} showsVerticalScrollIndicator={false}>
        {items.map(item => {
          const active = item.key === activeKey;
          return (
            <Pressable
              key={item.key}
              onPress={() => onItemPress(item.key)}
              style={[
                styles.item,
                active && { backgroundColor: theme.colors.muted, borderRadius: theme.radius.md },
              ]}
              accessibilityRole="menuitem"
              accessibilityState={{ selected: active }}>
              {item.icon}
              <Text variant="body" weight={active ? '600' : '400'} style={{ flex: 1 }}>
                {item.label}
              </Text>
              {item.badge ? (
                <View style={[styles.badge, { backgroundColor: theme.colors.destructive }]}>
                  <Text variant="caption" style={{ color: '#fff', fontSize: 10 }}>
                    {item.badge}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  sidebar: { width: 260, borderRightWidth: 1, paddingHorizontal: 12 },
  user: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, marginBottom: 8, borderBottomWidth: 1 },
  nav: { flex: 1 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 10, minHeight: 44 },
  badge: { borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
  footer: { paddingTop: 12 },
});
