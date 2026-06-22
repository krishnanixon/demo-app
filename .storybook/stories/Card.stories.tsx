import { Card } from '../../src/components/Card';
import { Text } from '../../src/components/Text';
import { ThemeProvider } from '../../src/theme/ThemeProvider';
import React from 'react';
import { View } from 'react-native';

export default {
  title: 'Components/Card',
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
  <Card title="Revenue" description="Monthly overview">
    <Text variant="h2">$124,500</Text>
  </Card>
);

export const Elevated = () => (
  <Card variant="elevated" size="comfortable" title="Analytics">
    <Text variant="body">Elevated card with shadow.</Text>
  </Card>
);

export const Outline = () => (
  <Card variant="outline" title="Outline Card">
    <Text variant="muted" muted>Subtle border style.</Text>
  </Card>
);
