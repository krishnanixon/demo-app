import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface ChartLegendItem {
  label: string;
  color: string;
}

export interface ChartLegendProps {
  items: ChartLegendItem[];
}

export const ChartLegend = memo(function ChartLegend({ items }: ChartLegendProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {items.map(item => (
        <View key={item.label} style={styles.item}>
          <View
            style={[
              styles.swatch,
              {
                backgroundColor: item.color,
                borderRadius: theme.radius.full ?? theme.radius.sm,
              },
            ]}
          />
          <Text variant="caption" muted>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 10, height: 10 },
});
