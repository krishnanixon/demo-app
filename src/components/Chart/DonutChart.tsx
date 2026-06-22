import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Text } from '../Text';
import { ChartLegend } from './ChartLegend';
import type { ChartDataPoint } from './types';
import { getSeriesColor, useChartColors } from './useChartColors';

export interface DonutChartProps {
  data: ChartDataPoint[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerValue?: string;
  showLegend?: boolean;
}

function polarToCartesian(cx: number, cy: number, radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export const DonutChart = memo(function DonutChart({
  data,
  size = 160,
  strokeWidth = 24,
  centerLabel,
  centerValue,
  showLegend = true,
}: DonutChartProps) {
  const colors = useChartColors();
  const total = data.reduce((sum, point) => sum + point.value, 0) || 1;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  let currentAngle = 0;

  const segments = data.map((point, index) => {
    const sweep = (point.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    currentAngle = endAngle;

    return {
      ...point,
      color: getSeriesColor(colors, index, point.color),
      path: describeArc(center, center, radius, startAngle, endAngle),
    };
  });

  return (
    <View style={styles.container} accessibilityRole="image" accessibilityLabel="Donut chart">
      <View style={styles.chartRow}>
        <View style={{ width: size, height: size }}>
          <Svg width={size} height={size}>
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke={colors.fill}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {segments.map((segment, index) => (
              <G key={`${segment.label}-${index}`}>
                <Path
                  d={segment.path}
                  stroke={segment.color}
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                />
              </G>
            ))}
          </Svg>
          {centerValue || centerLabel ? (
            <View style={[styles.center, { width: size, height: size }]}>
              {centerValue ? <Text variant="h3">{centerValue}</Text> : null}
              {centerLabel ? (
                <Text variant="caption" muted>
                  {centerLabel}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
      {showLegend ? (
        <ChartLegend
          items={segments.map(segment => ({
            label: `${segment.label} (${Math.round((segment.value / total) * 100)}%)`,
            color: segment.color,
          }))}
        />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { gap: 12 },
  chartRow: { alignItems: 'center' },
  center: {
    position: 'absolute',
    top: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
});
