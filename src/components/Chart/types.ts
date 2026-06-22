export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface ChartSeries {
  id: string;
  label: string;
  color?: string;
  data: ChartDataPoint[];
}
