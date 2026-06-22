import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text } from '../components/Text';
import { useTheme } from '../hooks/useTheme';
import { ComponentsShowcaseScreen, DashboardScreen, SettingsScreen } from '../screens';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  const theme = useTheme();
  return (
    <Text
      variant="caption"
      style={{
        color: focused ? theme.colors.primary : theme.colors.mutedForeground,
        fontWeight: focused ? '600' : '400',
      }}>
      {label}
    </Text>
  );
}

export function MainTabs() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
      }}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Dashboard" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Components"
        component={ComponentsShowcaseScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Components" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Settings" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}
