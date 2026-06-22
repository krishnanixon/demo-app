import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Alert,
  Avatar,
  Badge,
  BarChart,
  Button,
  Card,
  Checkbox,
  Chip,
  Divider,
  DonutChart,
  Input,
  LineChart,
  Progress,
  Radio,
  SearchInput,
  SegmentedControl,
  Switch,
  Tabs,
  Tag,
  Text,
  Textarea,
  useTheme,
  useThemeControls,
  useToast,
} from '../index';

/**
 * Interactive showcase of all core UI components.
 */
export function ComponentsShowcaseScreen() {
  const theme = useTheme();
  const { toggleColorScheme, mode } = useThemeControls();
  const { show } = useToast();
  const [checked, setChecked] = useState(false);
  const [radio, setRadio] = useState('a');
  const [switchOn, setSwitchOn] = useState(true);
  const [segment, setSegment] = useState('week');
  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text variant="h2">Component Library</Text>
        <Text variant="muted" muted>
          Enterprise UI · Theme: {mode}
        </Text>
        <Button variant="outline" size="sm" onPress={toggleColorScheme}>
          Toggle Theme
        </Button>
      </View>

      <Section title="Buttons">
        <View style={styles.row}>
          <Button variant="default" size="sm">Default</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="outline" size="sm">Outline</Button>
        </View>
        <View style={styles.row}>
          <Button variant="ghost" size="sm">Ghost</Button>
          <Button variant="destructive" size="sm">Delete</Button>
          <Button variant="success" size="sm">Success</Button>
        </View>
        <Button
          variant="default"
          loading={false}
          fullWidth
          onPress={() => show('Action completed!', 'success')}>
          Show Toast
        </Button>
      </Section>

      <Section title="Inputs">
        <Input label="Email" placeholder="Enter email" size="md" />
        <SearchInput value={search} onChangeText={setSearch} />
        <Textarea label="Notes" placeholder="Write something..." rows={3} />
      </Section>

      <Section title="Form Controls">
        <Checkbox checked={checked} onCheckedChange={setChecked} label="Accept terms" />
        <Radio selected={radio === 'a'} onSelect={() => setRadio('a')} label="Option A" />
        <Radio selected={radio === 'b'} onSelect={() => setRadio('b')} label="Option B" />
        <View style={styles.row}>
          <Text variant="body">Notifications</Text>
          <Switch value={switchOn} onValueChange={setSwitchOn} />
        </View>
      </Section>

      <Section title="Display">
        <View style={styles.row}>
          <Avatar name="Jane Doe" size="md" online />
          <Badge variant="default">New</Badge>
          <Chip label="Filter" selected />
          <Tag label="Enterprise" />
        </View>
        <Card variant="elevated" title="Card Title" description="Card description">
          <Text variant="body">Card content goes here.</Text>
        </Card>
        <Progress value={72} label="Progress" showValue />
        <Alert title="Info" description="This is an informational alert." variant="info" />
      </Section>

      <Section title="Charts">
        <Card variant="elevated" title="Revenue Trend">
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
        </Card>
        <Card variant="elevated" title="Pipeline by Stage">
          <BarChart
            data={[
              { label: 'Lead', value: 120 },
              { label: 'Qual', value: 86 },
              { label: 'Prop', value: 54 },
              { label: 'Close', value: 32 },
            ]}
            showValues
          />
        </Card>
        <Card variant="elevated" title="Revenue Mix">
          <DonutChart
            centerValue="100%"
            centerLabel="Total"
            data={[
              { label: 'Enterprise', value: 45 },
              { label: 'SMB', value: 30 },
              { label: 'Self-serve', value: 25 },
            ]}
          />
        </Card>
      </Section>

      <Section title="Navigation">
        <SegmentedControl
          options={[
            { label: 'Day', value: 'day' },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
          ]}
          value={segment}
          onChange={setSegment}
          fullWidth
        />
        <Tabs
          items={[
            { key: 'overview', label: 'Overview' },
            { key: 'analytics', label: 'Analytics', badge: 3 },
            { key: 'settings', label: 'Settings' },
          ]}
          activeKey={tab}
          onTabChange={setTab}
        />
      </Section>

      <Divider label="End of showcase" />
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="h4">{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, gap: 24, paddingBottom: 48 },
  header: { gap: 8 },
  section: { gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
});
