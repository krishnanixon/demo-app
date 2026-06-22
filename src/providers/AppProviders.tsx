import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ToastProvider } from '../components/Toast';
import { AuthProvider } from '../features/auth';
import { useColorScheme } from '../hooks/useColorScheme';
import { useTheme } from '../hooks/useTheme';
import { ThemeProvider } from '../theme/ThemeProvider';

function NavigationTheme({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const colorScheme = useColorScheme();

  const navigationTheme =
    colorScheme === 'dark'
      ? {
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.card,
            text: theme.colors.foreground,
            border: theme.colors.border,
            notification: theme.colors.destructive,
          },
        }
      : {
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.card,
            text: theme.colors.foreground,
            border: theme.colors.border,
            notification: theme.colors.destructive,
          },
        };

  return <NavigationContainer theme={navigationTheme}>{children}</NavigationContainer>;
}

export interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemeProvider defaultMode="system">
          <ToastProvider>
            <AuthProvider>
              <ErrorBoundary>
                <NavigationTheme>{children}</NavigationTheme>
              </ErrorBoundary>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
