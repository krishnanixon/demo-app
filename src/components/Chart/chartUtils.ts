const PADDING = { top: 12, right: 8, bottom: 28, left: 36 };

export function getChartPadding() {
  return PADDING;
}

export function getValueRange(values: number[], includeZero = true): { min: number; max: number } {
  const min = Math.min(...values, includeZero ? 0 : values[0] ?? 0);
  const max = Math.max(...values, 1);
  return { min, max: min === max ? max + 1 : max };
}

export function scaleValue(
  value: number,
  min: number,
  max: number,
  chartHeight: number,
): number {
  const range = max - min || 1;
  const innerHeight = chartHeight - PADDING.top - PADDING.bottom;
  return PADDING.top + innerHeight * (1 - (value - min) / range);
}

export function scaleX(index: number, count: number, chartWidth: number): number {
  const innerWidth = chartWidth - PADDING.left - PADDING.right;
  if (count <= 1) {
    return PADDING.left + innerWidth / 2;
  }
  return PADDING.left + (innerWidth * index) / (count - 1);
}

export function buildLinePath(
  values: number[],
  chartWidth: number,
  chartHeight: number,
  min: number,
  max: number,
): string {
  if (values.length === 0) {
    return '';
  }

  return values
    .map((value, index) => {
      const x = scaleX(index, values.length, chartWidth);
      const y = scaleValue(value, min, max, chartHeight);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

export function buildAreaPath(
  values: number[],
  chartWidth: number,
  chartHeight: number,
  min: number,
  max: number,
): string {
  if (values.length === 0) {
    return '';
  }

  const linePath = buildLinePath(values, chartWidth, chartHeight, min, max);
  const firstX = scaleX(0, values.length, chartWidth);
  const lastX = scaleX(values.length - 1, values.length, chartWidth);
  const baseY = chartHeight - PADDING.bottom;

  return `${linePath} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
}

export function formatAxisValue(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(0)}K`;
  }
  return Number.isInteger(value) ? `${value}` : value.toFixed(1);
}
