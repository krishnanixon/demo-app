import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Card } from '../Card';
import { Progress } from '../Progress';
import { Text } from '../Text';

export interface MetricCardProps {
  label: string;
  value: string | number;
  target?: number;
  current?: number;
  unit?: string;
}

export const MetricCard = memo(function MetricCard({
  label,
  value,
  target,
  current,
  unit,
}: MetricCardProps) {
  const theme = useTheme();
  const progress = target && current ? (current / target) * 100 : 0;

  return (
    <Card variant="default" size="default">
      <Text variant="muted" muted>
        {label}
      </Text>
      <View style={styles.valueRow}>
        <Text variant="h3">{value}</Text>
        {unit ? (
          <Text variant="caption" muted>
            {unit}
          </Text>
        ) : null}
      </View>
      {target && current !== undefined ? (
        <Progress value={current} max={target} size="sm" variant="default" />
      ) : null}
    </Card>
  );
});

const styles = StyleSheet.create({
  valueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
});
