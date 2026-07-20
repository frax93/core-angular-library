import { ChartData, ChartOptions, ChartTypeRegistry } from 'chart.js';

export interface ChartProperties<TType extends keyof ChartTypeRegistry> {
  data: ChartData<TType>;
  options: ChartOptions<TType>;
}

export type StackedBarChartProperties = ChartProperties<'bar'>;

export type DoughnutChartProperties = ChartProperties<'doughnut'>;
