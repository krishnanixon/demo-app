import { KpiCard } from '../../src/components/KpiCard';
import { ThemeProvider } from '../../src/theme/ThemeProvider';
import React from 'react';
import { View } from 'react-native';

export default {
  title: 'Enterprise/KpiCard',
  decorators: [
    (Story: React.ComponentType) => (
      <ThemeProvider>
        <View style={{ padding: 16, width: 200 }}>
          <Story />
        </View>
      </ThemeProvider>
    ),
  ],
};

export const Positive = () => (
  <KpiCard title="Revenue" value="$1.2M" change="+12.5%" changeType="positive" />
);

export const Negative = () => (
  <KpiCard title="Churn" value="2.8%" change="+0.3%" changeType="negative" />
);
