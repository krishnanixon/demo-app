import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { Text } from '../Text';

export interface KpiCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}

export const KpiCard = memo(function KpiCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
}: KpiCardProps) {
  const theme = useTheme();
  const changeColor =
    changeType === 'positive'
      ? theme.colors.success
      : changeType === 'negative'
        ? theme.colors.destructive
        : theme.colors.mutedForeground;

  return (
    <Card variant="elevated" size="compact">
      <View style={styles.header}>
        <Text variant="muted" muted>
          {title}
        </Text>
        {icon}
      </View>
      <Text variant="h2">{value}</Text>
      {change ? (
        <Text variant="caption" style={{ color: changeColor }}>
          {change}
        </Text>
      ) : null}
    </Card>
  );
});

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
