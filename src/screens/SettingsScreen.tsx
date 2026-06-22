import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Divider } from '../components/Divider';
import { Text } from '../components/Text';
import { env } from '../config';
import { useAuth } from '../features/auth';
import { useTheme } from '../hooks/useTheme';
import { useThemeControls } from '../hooks/useTheme';

export function SettingsScreen() {
  const theme = useTheme();
  const { mode, toggleColorScheme } = useThemeControls();
  const { user, signOut } = useAuth();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}>
      <Text variant="h3">Settings</Text>

      <Card variant="elevated" title="Account">
        <View style={styles.section}>
          <Text variant="label">Name</Text>
          <Text variant="body">{user?.name ?? '—'}</Text>
          <Text variant="label">Email</Text>
          <Text variant="body">{user?.email ?? '—'}</Text>
        </View>
      </Card>

      <Card variant="elevated" title="Appearance">
        <View style={styles.section}>
          <Text variant="body">Theme mode: {mode}</Text>
          <Button variant="outline" size="sm" onPress={toggleColorScheme}>
            Toggle theme
          </Button>
        </View>
      </Card>

      <Card variant="elevated" title="Environment">
        <View style={styles.section}>
          <Text variant="body">Environment: {env.environment}</Text>
          <Text variant="caption" muted>
            API: {env.apiBaseUrl}
          </Text>
        </View>
      </Card>

      <Divider />

      <Button variant="destructive" onPress={signOut}>
        Sign out
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  section: { gap: 8 },
});
