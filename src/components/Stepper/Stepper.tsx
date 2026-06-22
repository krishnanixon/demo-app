import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface StepperStep {
  key: string;
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
}

export const Stepper = memo(function Stepper({
  steps,
  currentStep,
  orientation = 'horizontal',
}: StepperProps) {
  const theme = useTheme();
  const isVertical = orientation === 'vertical';

  return (
    <View style={[styles.container, isVertical && styles.vertical]}>
      {steps.map((step, index) => {
        const completed = index < currentStep;
        const active = index === currentStep;
        const color = completed || active ? theme.colors.primary : theme.colors.mutedForeground;

        return (
          <View key={step.key} style={[styles.step, isVertical && styles.stepVertical]}>
            <View style={styles.indicatorRow}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: completed || active ? theme.colors.primary : theme.colors.muted,
                    borderColor: color,
                  },
                ]}>
                <Text variant="caption" style={{ color: completed || active ? theme.colors.primaryForeground : theme.colors.mutedForeground, fontWeight: '600' }}>
                  {completed ? '✓' : index + 1}
                </Text>
              </View>
              {index < steps.length - 1 ? (
                <View
                  style={[
                    isVertical ? styles.lineVertical : styles.lineHorizontal,
                    { backgroundColor: completed ? theme.colors.primary : theme.colors.border },
                  ]}
                />
              ) : null}
            </View>
            <View style={styles.stepContent}>
              <Text variant="label" weight={active ? '600' : '400'}>
                {step.title}
              </Text>
              {step.description ? (
                <Text variant="caption" muted>
                  {step.description}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row' },
  vertical: { flexDirection: 'column' },
  step: { flex: 1, gap: 8 },
  stepVertical: { flexDirection: 'row', flex: 0, gap: 12, marginBottom: 16 },
  indicatorRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  lineHorizontal: { flex: 1, height: 2, marginHorizontal: 4 },
  lineVertical: { width: 2, flex: 1, marginVertical: 4, marginLeft: 13 },
  stepContent: { gap: 2, paddingTop: 4 },
});
