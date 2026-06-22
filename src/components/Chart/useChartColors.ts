import { useMemo } from 'react';
import { useTheme } from '../../hooks/useTheme';

export interface ChartColors {
  series: string[];
  grid: string;
  axis: string;
  label: string;
  fill: string;
}

export function useChartColors(): ChartColors {
  const theme = useTheme();

  return useMemo(
    () => ({
      series: [
        theme.colors.accent,
        theme.colors.ring,
        theme.colors.success,
        theme.colors.warning,
        theme.colors.destructive,
        theme.colors.primary,
      ],
      grid: theme.colors.border,
      axis: theme.colors.mutedForeground,
      label: theme.colors.mutedForeground,
      fill: theme.colors.muted,
    }),
    [theme.colors],
  );
}

export function getSeriesColor(colors: ChartColors, index: number, override?: string): string {
  return override ?? colors.series[index % colors.series.length];
}
