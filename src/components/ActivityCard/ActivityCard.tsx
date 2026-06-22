import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Avatar } from '../Avatar';
import { Card } from '../Card';
import { Text } from '../Text';

export interface ActivityCardProps {
  userName: string;
  action: string;
  target?: string;
  timestamp: string;
  icon?: React.ReactNode;
}

export const ActivityCard = memo(function ActivityCard({
  userName,
  action,
  target,
  timestamp,
  icon,
}: ActivityCardProps) {
  const theme = useTheme();

  return (
    <Card variant="default" size="compact">
      <View style={styles.row}>
        <Avatar name={userName} size="sm" />
        <View style={styles.content}>
          <Text variant="body">
            <Text variant="body" weight="600">
              {userName}
            </Text>{' '}
            {action}
            {target ? (
              <Text variant="body" weight="600">
                {' '}
                {target}
              </Text>
            ) : null}
          </Text>
          <Text variant="caption" muted>
            {timestamp}
          </Text>
        </View>
        {icon}
      </View>
    </Card>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  content: { flex: 1, gap: 2 },
});
