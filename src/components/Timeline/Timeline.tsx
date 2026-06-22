import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  icon?: React.ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline = memo(function Timeline({ items }: TimelineProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={item.id} style={styles.item}>
          <View style={styles.indicator}>
            <View style={[styles.dot, { backgroundColor: theme.colors.primary, borderColor: theme.colors.card }]} />
            {index < items.length - 1 ? (
              <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
            ) : null}
          </View>
          <View style={styles.content}>
            <View style={styles.header}>
              <Text variant="title">{item.title}</Text>
              {item.timestamp ? (
                <Text variant="caption" muted>
                  {item.timestamp}
                </Text>
              ) : null}
            </View>
            {item.description ? (
              <Text variant="muted" muted>
                {item.description}
              </Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { gap: 0 },
  item: { flexDirection: 'row', gap: 12 },
  indicator: { alignItems: 'center', width: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
  line: { width: 2, flex: 1, minHeight: 40 },
  content: { flex: 1, paddingBottom: 20, gap: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
