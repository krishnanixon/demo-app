import { Input } from '../../src/components/Input';
import { ThemeProvider } from '../../src/theme/ThemeProvider';
import React from 'react';
import { View } from 'react-native';

export default {
  title: 'Components/Input',
  decorators: [
    (Story: React.ComponentType) => (
      <ThemeProvider>
        <View style={{ padding: 16 }}>
          <Story />
        </View>
      </ThemeProvider>
    ),
  ],
};

export const Default = () => (
  <Input label="Email" placeholder="Enter email" size="md" />
);

export const WithError = () => (
  <Input
    label="Password"
    placeholder="Enter password"
    errorText="Password is required"
    secureTextEntry
  />
);

export const WithHelper = () => (
  <Input label="Username" placeholder="Choose username" helperText="Must be unique" />
);
