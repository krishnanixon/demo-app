import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  ActivityCard,
  AppBar,
  BarChart,
  DashboardWidget,
  DataTable,
  DonutChart,
  KpiCard,
  LineChart,
  MetricCard,
  NotificationItem,
  StatsCard,
  Text,
  Timeline,
  useTheme,
  UserCard,
} from '../index';

const tableData = [
  { id: '1', name: 'Acme Corp', revenue: '$124,500', status: 'Active' },
  { id: '2', name: 'Globex Inc', revenue: '$89,200', status: 'Active' },
  { id: '3', name: 'Initech', revenue: '$45,800', status: 'Pending' },
  { id: '4', name: 'Umbrella Co', revenue: '$201,300', status: 'Active' },
];

/**
 * Enterprise CRM/ERP dashboard example screen.
 */
export function DashboardScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title="Dashboard"
        subtitle="Enterprise Analytics"
        notificationCount={5}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="h3">Overview</Text>
        <View style={styles.kpiGrid}>
          <View style={styles.kpiItem}>
            <KpiCard title="Revenue" value="$1.2M" change="+12.5%" changeType="positive" />
          </View>
          <View style={styles.kpiItem}>
            <KpiCard title="Customers" value="8,429" change="+3.2%" changeType="positive" />
          </View>
          <View style={styles.kpiItem}>
            <KpiCard title="Churn Rate" value="2.1%" change="-0.4%" changeType="positive" />
          </View>
          <View style={styles.kpiItem}>
            <KpiCard title="Tickets" value="142" change="+8" changeType="negative" />
          </View>
        </View>

        <StatsCard
          title="Performance Metrics"
          stats={[
            { label: 'Conversion', value: '4.8%' },
            { label: 'Avg. Deal', value: '$12.4K' },
            { label: 'Response Time', value: '2.1h' },
            { label: 'NPS Score', value: '72' },
          ]}
        />

        <MetricCard label="Monthly Target" value="78%" target={100} current={78} unit="complete" />

        <DashboardWidget title="Revenue Trend" subtitle="Last 6 months">
          <LineChart
            data={[
              { label: 'Jan', value: 920 },
              { label: 'Feb', value: 1040 },
              { label: 'Mar', value: 980 },
              { label: 'Apr', value: 1180 },
              { label: 'May', value: 1120 },
              { label: 'Jun', value: 1240 },
            ]}
          />
        </DashboardWidget>

        <DashboardWidget title="Pipeline by Stage">
          <BarChart
            data={[
              { label: 'Lead', value: 142 },
              { label: 'Qual', value: 98 },
              { label: 'Prop', value: 64 },
              { label: 'Close', value: 38 },
            ]}
            showValues
          />
        </DashboardWidget>

        <DashboardWidget title="Revenue Mix">
          <DonutChart
            centerValue="$1.2M"
            centerLabel="Total"
            data={[
              { label: 'Enterprise', value: 540 },
              { label: 'SMB', value: 380 },
              { label: 'Self-serve', value: 280 },
            ]}
          />
        </DashboardWidget>

        <DashboardWidget title="Recent Activity" subtitle="Last 24 hours">
          <ActivityCard
            userName="Sarah Chen"
            action="closed deal with"
            target="Acme Corp"
            timestamp="2 hours ago"
          />
          <ActivityCard
            userName="Mike Johnson"
            action="updated pipeline for"
            target="Q2 Forecast"
            timestamp="4 hours ago"
          />
        </DashboardWidget>

        <DashboardWidget title="Sales Pipeline">
          <DataTable
            columns={[
              { key: 'name', title: 'Company' },
              { key: 'revenue', title: 'Revenue' },
              { key: 'status', title: 'Status' },
            ]}
            data={tableData}
            keyExtractor={row => row.id}
            searchKeys={['name', 'status']}
            pageSize={3}
          />
        </DashboardWidget>

        <Text variant="h4">Team</Text>
        <UserCard
          name="Alex Rivera"
          role="Account Executive"
          email="alex@company.com"
          status="online"
          badge="Top Performer"
        />

        <Text variant="h4">Notifications</Text>
        <NotificationItem
          title="New lead assigned"
          message="A high-value lead has been assigned to your pipeline."
          timestamp="5m ago"
          variant="info"
        />
        <NotificationItem
          title="Payment received"
          message="Invoice #4521 has been paid in full."
          timestamp="1h ago"
          variant="success"
          read
        />

        <DashboardWidget title="Project Timeline">
          <Timeline
            items={[
              { id: '1', title: 'Discovery', description: 'Requirements gathered', timestamp: 'Jan 15' },
              { id: '2', title: 'Design', description: 'UI/UX approved', timestamp: 'Feb 1' },
              { id: '3', title: 'Development', description: 'In progress', timestamp: 'Mar 1' },
            ]}
          />
        </DashboardWidget>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 20, paddingBottom: 40 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kpiItem: { width: '47%', flexGrow: 1 },
});
