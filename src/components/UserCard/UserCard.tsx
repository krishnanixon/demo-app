import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { Text } from '../Text';

export interface UserCardProps {
  name: string;
  role?: string;
  email?: string;
  status?: 'online' | 'offline' | 'away';
  badge?: string;
  actions?: React.ReactNode;
}

export const UserCard = memo(function UserCard({
  name,
  role,
  email,
  status,
  badge,
  actions,
}: UserCardProps) {
  const theme = useTheme();

  return (
    <Card variant="outline" size="default">
      <View style={styles.row}>
        <Avatar name={name} size="lg" online={status === 'online'} />
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text variant="title">{name}</Text>
            {badge ? <Badge variant="secondary" size="sm">{badge}</Badge> : null}
          </View>
          {role ? (
            <Text variant="muted" muted>
              {role}
            </Text>
          ) : null}
          {email ? (
            <Text variant="caption" muted>
              {email}
            </Text>
          ) : null}
        </View>
      </View>
      {actions ? <View style={[styles.actions, { borderTopColor: theme.colors.border }]}>{actions}</View> : null}
    </Card>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  info: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actions: { marginTop: 12, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
});
