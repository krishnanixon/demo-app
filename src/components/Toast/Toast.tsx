import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeIn, FadeOut } from '../../animations';
import { useTheme } from '../../hooks/useTheme';
import type { FeedbackVariant } from '../../types/theme';
import { Text } from '../Text';

export interface ToastData {
  id: string;
  message: string;
  variant?: FeedbackVariant;
  duration?: number;
}

interface ToastContextValue {
  show: (message: string, variant?: FeedbackVariant, duration?: number) => void;
  hide: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const insets = useSafeAreaInsets();

  const hide = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const show = useCallback(
    (message: string, variant: FeedbackVariant = 'info', duration = 3000) => {
      const id = `toast-${Date.now()}`;
      setToasts(prev => [...prev, { id, message, variant, duration }]);
      setTimeout(() => hide(id), duration);
    },
    [hide],
  );

  const value = useMemo(() => ({ show, hide }), [show, hide]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <View style={[styles.container, { top: insets.top + 12 }]} pointerEvents="box-none">
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onDismiss={() => hide(toast.id)} />
        ))}
      </View>
    </ToastContext.Provider>
  );
}

const ToastItem = React.memo(function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastData;
  onDismiss: () => void;
}) {
  const theme = useTheme();
  const bgMap: Record<FeedbackVariant, string> = {
    success: theme.colors.success,
    error: theme.colors.destructive,
    warning: theme.colors.warning,
    info: theme.colors.primary,
  };
  const fgMap: Record<FeedbackVariant, string> = {
    success: theme.colors.successForeground,
    error: theme.colors.destructiveForeground,
    warning: theme.colors.warningForeground,
    info: theme.colors.primaryForeground,
  };
  const variant = toast.variant ?? 'info';

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={[
        styles.toast,
        {
          backgroundColor: bgMap[variant],
          borderRadius: theme.radius.md,
          ...theme.shadows.md,
        },
      ]}>
      <Text variant="label" style={{ color: fgMap[variant], flex: 1 }}>
        {toast.message}
      </Text>
    </Animated.View>
  );
});

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export const Toast = { Provider: ToastProvider, useToast };

const styles = StyleSheet.create({
  container: { position: 'absolute', left: 16, right: 16, gap: 8, zIndex: 9999 },
  toast: { paddingHorizontal: 16, paddingVertical: 12, minHeight: 44 },
});
