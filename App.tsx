import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useColorScheme } from './src/hooks/useColorScheme';
import { useTheme } from './src/hooks/useTheme';
import { RootNavigator } from './src/navigation';
import { AppProviders } from './src/providers';

function AppShell() {
  const colorScheme = useColorScheme();
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <RootNavigator />
    </View>
  );
}

function App() {
  return (
    <AppProviders>
      <AppShell />
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default App;
