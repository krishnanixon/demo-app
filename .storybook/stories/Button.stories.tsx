import { Button } from '../../src/components/Button';
import { ThemeProvider } from '../../src/theme/ThemeProvider';
import { ToastProvider } from '../../src/components/Toast';
import React from 'react';
import { View } from 'react-native';

export default {
  title: 'Components/Button',
  decorators: [
    (Story: React.ComponentType) => (
      <ThemeProvider>
        <ToastProvider>
          <View style={{ padding: 16, flex: 1 }}>
            <Story />
          </View>
        </ToastProvider>
      </ThemeProvider>
    ),
  ],
};

export const Default = () => <Button variant="default">Save</Button>;
export const Secondary = () => <Button variant="secondary">Cancel</Button>;
export const Outline = () => <Button variant="outline">Outline</Button>;
export const Destructive = () => <Button variant="destructive">Delete</Button>;
export const Loading = () => <Button loading>Loading</Button>;
export const FullWidth = () => <Button fullWidth>Full Width</Button>;
