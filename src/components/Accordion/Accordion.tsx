import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface AccordionItem {
  key: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion = memo(function Accordion({
  items,
  allowMultiple = false,
}: AccordionProps) {
  const [expanded, setExpanded] = useState<string[]>([]);
  const theme = useTheme();

  const toggle = (key: string) => {
    setExpanded(prev => {
      if (prev.includes(key)) return prev.filter(k => k !== key);
      return allowMultiple ? [...prev, key] : [key];
    });
  };

  return (
    <View style={[styles.container, { borderColor: theme.colors.border, borderRadius: theme.radius.lg }]}>
      {items.map((item, index) => (
        <AccordionSection
          key={item.key}
          item={item}
          expanded={expanded.includes(item.key)}
          onToggle={() => toggle(item.key)}
          isLast={index === items.length - 1}
        />
      ))}
    </View>
  );
});

const AccordionSection = memo(function AccordionSection({
  item,
  expanded,
  onToggle,
  isLast,
}: {
  item: AccordionItem;
  expanded: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const theme = useTheme();
  const height = useSharedValue(expanded ? 1 : 0);
  height.value = withTiming(expanded ? 1 : 0, { duration: 200 });
  const animStyle = useAnimatedStyle(() => ({ opacity: height.value }));

  return (
    <View style={[styles.section, !isLast && { borderBottomWidth: 1, borderBottomColor: theme.colors.border }]}>
      <Pressable
        onPress={onToggle}
        style={styles.header}
        accessibilityRole="button"
        accessibilityState={{ expanded }}>
        <Text variant="title">{item.title}</Text>
        <Text variant="caption" muted>
          {expanded ? '−' : '+'}
        </Text>
      </Pressable>
      {expanded ? (
        <Animated.View style={[styles.body, animStyle]}>{item.content}</Animated.View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { borderWidth: 1, overflow: 'hidden' },
  section: {},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    minHeight: 44,
  },
  body: { paddingHorizontal: 16, paddingBottom: 16 },
});
