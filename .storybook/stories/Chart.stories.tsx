import React from 'react';
import { View } from 'react-native';
import { BarChart, DonutChart, LineChart } from '../../src/components/Chart';
import { ThemeProvider } from '../../src/theme/ThemeProvider';

export default {
  title: 'Enterprise/Charts',
  decorators: [
    (Story: React.ComponentType) => (
      <ThemeProvider>
        <View style={{ padding: 16, gap: 24 }}>
          <Story />
        </View>
      </ThemeProvider>
    ),
  ],
};

export const Line = () => (
  <LineChart
    data={[
      { label: 'Jan', value: 42 },
      { label: 'Feb', value: 58 },
      { label: 'Mar', value: 51 },
      { label: 'Apr', value: 72 },
      { label: 'May', value: 68 },
      { label: 'Jun', value: 84 },
    ]}
  />
);

export const Bar = () => (
  <BarChart
    data={[
      { label: 'Lead', value: 120 },
      { label: 'Qual', value: 86 },
      { label: 'Prop', value: 54 },
      { label: 'Close', value: 32 },
    ]}
    showValues
  />
);

export const Donut = () => (
  <DonutChart
    centerValue="100%"
    centerLabel="Total"
    data={[
      { label: 'Enterprise', value: 45 },
      { label: 'SMB', value: 30 },
      { label: 'Self-serve', value: 25 },
    ]}
  />
);
