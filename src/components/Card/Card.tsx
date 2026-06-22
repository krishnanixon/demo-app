import React, { memo, useMemo } from 'react';
import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { CardSize, CardVariant } from '../../types/theme';
import { cardSizes } from '../../theme/sizes';
import { Text } from '../Text';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  size?: CardSize;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  actions?: React.ReactNode;
  title?: string;
  description?: string;
}

/**
 * Card container with header, content, footer, and action slots.
 *
 * @example
 * <Card variant="default" size="comfortable" title="Revenue" />
 */
export const Card = memo(function Card({
  variant = 'default',
  size = 'default',
  header,
  footer,
  actions,
  title,
  description,
  children,
  style,
  ...props
}: CardProps) {
  const theme = useTheme();
  const sizeConfig = cardSizes[size];

  const cardStyle = useMemo<ViewStyle>(() => {
    const base: ViewStyle = {
      borderRadius: theme.radius.lg,
      padding: sizeConfig.padding,
      gap: sizeConfig.gap,
      backgroundColor: theme.colors.card,
      borderColor: theme.colors.border,
    };

    switch (variant) {
      case 'outline':
        return { ...base, borderWidth: 1 };
      case 'elevated':
        return { ...base, ...theme.shadows.md };
      case 'glass':
        return {
          ...base,
          backgroundColor: theme.isDark
            ? 'rgba(255,255,255,0.05)'
            : 'rgba(255,255,255,0.8)',
          borderWidth: 1,
        };
      default:
        return { ...base, borderWidth: 1 };
    }
  }, [variant, theme, sizeConfig]);

  return (
    <View style={[cardStyle, style]} {...props}>
      {header ?? (title ? (
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text variant="title">{title}</Text>
            {description ? (
              <Text variant="muted" muted>
                {description}
              </Text>
            ) : null}
          </View>
          {actions ? <View style={styles.actions}>{actions}</View> : null}
        </View>
      ) : null)}
      {children}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerText: { flex: 1, gap: 4 },
  actions: { marginLeft: 12 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12 },
});
