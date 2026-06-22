import React, { memo, useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface TabItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

export interface TabsProps {
  items: TabItem[];
  activeKey: string;
  onTabChange: (key: string) => void;
  scrollable?: boolean;
}

export const Tabs = memo(function Tabs({
  items,
  activeKey,
  onTabChange,
  scrollable = false,
}: TabsProps) {
  const theme = useTheme();
  const Container = scrollable ? ScrollView : View;

  return (
    <Container
      horizontal={scrollable}
      showsHorizontalScrollIndicator={false}
      style={[styles.container, { borderBottomColor: theme.colors.border }]}>
      {items.map(item => {
        const active = item.key === activeKey;
        return (
          <TabButton
            key={item.key}
            item={item}
            active={active}
            onPress={() => onTabChange(item.key)}
          />
        );
      })}
    </Container>
  );
});

const TabButton = memo(function TabButton({
  item,
  active,
  onPress,
}: {
  item: TabItem;
  active: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      style={[styles.tab, active && { borderBottomColor: theme.colors.primary }]}>
      {item.icon}
      <Text
        variant="label"
        style={{ color: active ? theme.colors.foreground : theme.colors.mutedForeground }}>
        {item.label}
      </Text>
      {item.badge ? (
        <View style={[styles.badge, { backgroundColor: theme.colors.destructive }]}>
          <Text variant="caption" style={{ color: theme.colors.destructiveForeground, fontSize: 10 }}>
            {item.badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    minHeight: 44,
  },
  badge: { borderRadius: 10, paddingHorizontal: 5, paddingVertical: 1, minWidth: 18, alignItems: 'center' },
});
