import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Input } from '../../../components/Input';
import { Text } from '../../../components/Text';
import { useToast } from '../../../components/Toast';
import { useTheme } from '../../../hooks/useTheme';
import { useAuth } from '../context/AuthContext';

export function LoginScreen() {
  const theme = useTheme();
  const { show } = useToast();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('demo@company.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await signIn(email, password);
      show('Welcome back!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign in failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text variant="h2">Welcome back</Text>
          <Text variant="muted" muted>
            Sign in to continue to your workspace
          </Text>
        </View>

        <Card variant="elevated" title="Sign in">
          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@company.com"
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              secureTextEntry
              autoComplete="password"
              errorText={error ?? undefined}
            />
            <Button variant="default" fullWidth loading={loading} onPress={handleSignIn}>
              Sign in
            </Button>
            <Text variant="caption" muted>
              Demo mode: any email/password works. Wire `signIn` to your API.
            </Text>
          </View>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20, gap: 20 },
  header: { gap: 8 },
  form: { gap: 16 },
});
