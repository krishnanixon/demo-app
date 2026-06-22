import React, { memo } from 'react';
import { StyleSheet, View, type DimensionValue } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Card } from '../Card';
import { Text } from '../Text';

export interface StatItem {
  label: string;
  value: string | number;
}

export interface StatsCardProps {
  title: string;
  stats: StatItem[];
  columns?: 2 | 3 | 4;
}

export const StatsCard = memo(function StatsCard({
  title,
  stats,
  columns = 2,
}: StatsCardProps) {
  const theme = useTheme();

  return (
    <Card title={title} variant="outline" size="default">
      <View style={[styles.grid, { gap: theme.spacing[4] }]}>
        {stats.map(stat => (
          <View key={stat.label} style={styles.stat}>
            <Text variant="caption" muted>
              {stat.label}
            </Text>
            <Text variant="title">{stat.value}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
});

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  stat: { gap: 4, width: '47%' as DimensionValue },
});
