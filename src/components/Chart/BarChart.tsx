import React, { memo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';
import {
  formatAxisValue,
  getChartPadding,
  getValueRange,
  scaleValue,
} from './chartUtils';
import type { ChartDataPoint } from './types';
import { getSeriesColor, useChartColors } from './useChartColors';

export interface BarChartProps {
  data: ChartDataPoint[];
  height?: number;
  showGrid?: boolean;
  showLabels?: boolean;
  showValues?: boolean;
}

export const BarChart = memo(function BarChart({
  data,
  height = 180,
  showGrid = true,
  showLabels = true,
  showValues = false,
}: BarChartProps) {
  const colors = useChartColors();
  const [width, setWidth] = useState(0);
  const values = data.map(point => point.value);
  const { min, max } = getValueRange(values);
  const padding = getChartPadding();
  const innerWidth = Math.max(width - padding.left - padding.right, 0);
  const barGap = 12;
  const barWidth = data.length > 0 ? (innerWidth - barGap * (data.length - 1)) / data.length : 0;
  const gridLines = 4;

  return (
    <View
      style={styles.container}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      accessibilityRole="image"
      accessibilityLabel="Bar chart">
      {width > 0 ? (
        <Svg width={width} height={height}>
          {showGrid
            ? Array.from({ length: gridLines + 1 }, (_, index) => {
                const value = min + ((max - min) * index) / gridLines;
                const y = scaleValue(value, min, max, height);
                return (
                  <Line
                    key={`grid-${index}`}
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke={colors.grid}
                    strokeWidth={1}
                  />
                );
              })
            : null}

          {data.map((point, index) => {
            const x = padding.left + index * (barWidth + barGap);
            const y = scaleValue(point.value, min, max, height);
            const barHeight = height - padding.bottom - y;
            const fill = getSeriesColor(colors, index, point.color);

            return (
              <React.Fragment key={`${point.label}-${index}`}>
                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={4}
                  fill={fill}
                />
                {showValues ? (
                  <SvgText
                    x={x + barWidth / 2}
                    y={y - 6}
                    fontSize={10}
                    fill={colors.axis}
                    textAnchor="middle">
                    {formatAxisValue(point.value)}
                  </SvgText>
                ) : null}
                {showLabels ? (
                  <SvgText
                    x={x + barWidth / 2}
                    y={height - 8}
                    fontSize={10}
                    fill={colors.label}
                    textAnchor="middle">
                    {point.label}
                  </SvgText>
                ) : null}
              </React.Fragment>
            );
          })}

          <SvgText
            x={padding.left - 8}
            y={scaleValue(max, min, max, height) + 4}
            fontSize={10}
            fill={colors.axis}
            textAnchor="end">
            {formatAxisValue(max)}
          </SvgText>
        </Svg>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { width: '100%' },
});
