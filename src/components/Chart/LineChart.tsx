import React, { memo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../hooks/useTheme';
import {
  buildAreaPath,
  buildLinePath,
  formatAxisValue,
  getChartPadding,
  getValueRange,
  scaleValue,
  scaleX,
} from './chartUtils';
import type { ChartDataPoint } from './types';
import { useChartColors } from './useChartColors';

export interface LineChartProps {
  data: ChartDataPoint[];
  height?: number;
  color?: string;
  showGrid?: boolean;
  showArea?: boolean;
  showDots?: boolean;
  showLabels?: boolean;
}

export const LineChart = memo(function LineChart({
  data,
  height = 180,
  color,
  showGrid = true,
  showArea = true,
  showDots = true,
  showLabels = true,
}: LineChartProps) {
  const theme = useTheme();
  const colors = useChartColors();
  const [width, setWidth] = useState(0);
  const strokeColor = color ?? colors.series[0];
  const values = data.map(point => point.value);
  const { min, max } = getValueRange(values);
  const padding = getChartPadding();
  const gridLines = 4;

  const linePath = width > 0 ? buildLinePath(values, width, height, min, max) : '';
  const areaPath = width > 0 ? buildAreaPath(values, width, height, min, max) : '';

  return (
    <View
      style={styles.container}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      accessibilityRole="image"
      accessibilityLabel="Line chart">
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

          {showArea && areaPath ? (
            <Path d={areaPath} fill={strokeColor} opacity={0.12} />
          ) : null}

          {linePath ? (
            <Path
              d={linePath}
              stroke={strokeColor}
              strokeWidth={2}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {showDots
            ? data.map((point, index) => {
                const x = scaleX(index, data.length, width);
                const y = scaleValue(point.value, min, max, height);
                return (
                  <Circle
                    key={`${point.label}-${index}`}
                    cx={x}
                    cy={y}
                    r={4}
                    fill={theme.colors.card}
                    stroke={strokeColor}
                    strokeWidth={2}
                  />
                );
              })
            : null}

          {showLabels
            ? data.map((point, index) => {
                const x = scaleX(index, data.length, width);
                return (
                  <SvgText
                    key={`label-${point.label}-${index}`}
                    x={x}
                    y={height - 8}
                    fontSize={10}
                    fill={colors.label}
                    textAnchor="middle">
                    {point.label}
                  </SvgText>
                );
              })
            : null}

          <SvgText
            x={padding.left - 8}
            y={scaleValue(max, min, max, height) + 4}
            fontSize={10}
            fill={colors.axis}
            textAnchor="end">
            {formatAxisValue(max)}
          </SvgText>
          <SvgText
            x={padding.left - 8}
            y={height - padding.bottom + 4}
            fontSize={10}
            fill={colors.axis}
            textAnchor="end">
            {formatAxisValue(min)}
          </SvgText>
        </Svg>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { width: '100%' },
});
