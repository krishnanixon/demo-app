/**
 * Enterprise UI Component Library
 * Shadcn-inspired React Native design system
 */

// Theme
export { ThemeProvider, useThemeContext } from './theme/ThemeProvider';
export { lightColors } from './theme/light';
export { darkColors } from './theme/dark';
export { spacing } from './theme/spacing';
export { radius } from './theme/radius';
export { typography } from './theme/typography';
export { shadows } from './theme/shadows';
export { componentSizes, inputSizes, cardSizes } from './theme/sizes';

// Hooks
export { useTheme, useThemeControls } from './hooks/useTheme';
export { useColorScheme } from './hooks/useColorScheme';
export { useResponsive } from './hooks/useResponsive';

// Utils
export { cva, getVariantColors, getSizeHeight } from './utils/variants';
export { cn, ensureMinTouchTarget, getHitSlop, generateId } from './utils/helpers';
export { responsiveValue, responsiveSpacing, getDeviceType } from './utils/responsive';

// Animations
export {
  FadeIn,
  FadeOut,
  SlideUp,
  SlideDown,
  ScaleIn,
  ScaleOut,
  usePressScale,
  useFadeAnimation,
} from './animations';

// Types
export type {
  Theme,
  ColorTokens,
  ColorScheme,
  ThemeMode,
  ComponentVariant,
  ComponentSize,
  CardVariant,
  CardSize,
  FeedbackVariant,
} from './types/theme';

// Components
export { Text } from './components/Text';
export { Button } from './components/Button';
export { Input } from './components/Input';
export { Textarea } from './components/Textarea';
export { SearchInput } from './components/SearchInput';
export { Card } from './components/Card';
export { Avatar } from './components/Avatar';
export { Badge } from './components/Badge';
export { Chip } from './components/Chip';
export { Tag } from './components/Tag';
export { Divider } from './components/Divider';
export { Checkbox } from './components/Checkbox';
export { Radio } from './components/Radio';
export { Switch } from './components/Switch';
export { Tabs } from './components/Tabs';
export { SegmentedControl } from './components/SegmentedControl';
export { Select } from './components/Select';
export { Dropdown } from './components/Dropdown';
export { Modal } from './components/Modal';
export { Dialog } from './components/Dialog';
export { ConfirmationDialog } from './components/ConfirmationDialog';
export { BottomSheet } from './components/BottomSheet';
export { Drawer } from './components/Drawer';
export { Toast, ToastProvider, useToast } from './components/Toast';
export { Snackbar } from './components/Snackbar';
export { Alert } from './components/Alert';
export { Loader } from './components/Loader';
export { Skeleton } from './components/Skeleton';
export { Tooltip } from './components/Tooltip';
export { Popover } from './components/Popover';
export { Accordion } from './components/Accordion';
export { ListItem } from './components/ListItem';
export { Table } from './components/Table';
export { DataTable } from './components/DataTable';
export { Timeline } from './components/Timeline';
export { Progress } from './components/Progress';
export { Stepper } from './components/Stepper';
export { EmptyState } from './components/EmptyState';
export { FAB } from './components/FAB';
export { AppBar } from './components/AppBar';
export { NavigationBar } from './components/NavigationBar';
export { Sidebar } from './components/Sidebar';
export { KpiCard } from './components/KpiCard';
export { StatsCard } from './components/StatsCard';
export { MetricCard } from './components/MetricCard';
export { DashboardWidget } from './components/DashboardWidget';
export { NotificationItem } from './components/NotificationItem';
export { UserCard } from './components/UserCard';
export { ActivityCard } from './components/ActivityCard';
export { LineChart, BarChart, DonutChart, ChartLegend } from './components/Chart';
export { ErrorBoundary } from './components/ErrorBoundary';

// App foundation
export { env } from './config';
export type { EnvConfig, AppEnvironment } from './config';
export { createApiClient, ApiError } from './services/api';
export type { ApiClientConfig, ApiRequestOptions } from './services/api';
export {
  appStorage,
  getStorageString,
  setStorageString,
  removeStorageKey,
} from './services/storage';
export { AppProviders } from './providers';
export type { AppProvidersProps } from './providers';
export { RootNavigator, MainTabs } from './navigation';
export type {
  RootStackParamList,
  AuthStackParamList,
  MainTabParamList,
} from './navigation';
export { AuthProvider, useAuth, LoginScreen } from './features/auth';
export type { AuthUser } from './features/auth';
export { ComponentsShowcaseScreen, DashboardScreen, SettingsScreen } from './screens';

// Component prop types
export type { ButtonProps } from './components/Button';
export type { InputProps } from './components/Input';
export type { CardProps } from './components/Card';
export type { DataTableProps } from './components/DataTable';
export type { KpiCardProps } from './components/KpiCard';
export type {
  LineChartProps,
  BarChartProps,
  DonutChartProps,
  ChartLegendProps,
  ChartDataPoint,
} from './components/Chart';
export type { ErrorBoundaryProps } from './components/ErrorBoundary';
