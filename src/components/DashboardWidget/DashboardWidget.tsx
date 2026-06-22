import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Card } from '../Card';
import { Text } from '../Text';

export interface DashboardWidgetProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  loading?: boolean;
}

export const DashboardWidget = memo(function DashboardWidget({
  title,
  subtitle,
  children,
  actions,
  loading = false,
}: DashboardWidgetProps) {
  const theme = useTheme();

  return (
    <Card
      variant="elevated"
      size="comfortable"
      title={title}
      description={subtitle}
      actions={actions}>
      {loading ? (
        <View style={[styles.loading, { backgroundColor: theme.colors.muted, borderRadius: theme.radius.md }]}>
          <Text variant="muted" muted>
            Loading...
          </Text>
        </View>
      ) : (
        children
      )}
    </Card>
  );
});

const styles = StyleSheet.create({
  loading: { padding: 32, alignItems: 'center' },
});
