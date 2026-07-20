import { TemplateRef } from '@angular/core';

export enum ProgressIndicatorEnum {
  dots = 'dots',
  bar = 'bar',
}

export interface ProgressIndicatorProperties {
  showRatio: boolean;
  showPercentage: boolean;
}

interface ButtonProperties {
  label: string;
  onClick: (step: number) => Promise<unknown>;
  disabled?: boolean;
}

export type DotsIndicatorProperties = ProgressIndicatorProperties & { percentageLabel?: string };
export type BarIndicatorProperties = ProgressIndicatorProperties & { ratioLabel?: string };

export type BackActionProperties = ButtonProperties & { percentageLabel?: string };
export type ForwardActionProperties = ButtonProperties & { ratioLabel?: string };

export type ActionProperties = {
  backButton?: BackActionProperties;
  forwardButton?: ForwardActionProperties;
};

export type ProgressIndicatorPropertiesType =
  | {
      barProps?: BarIndicatorProperties;
      type?: ProgressIndicatorEnum.bar;
    }
  | {
      dotsProps?: DotsIndicatorProperties;
      type?: ProgressIndicatorEnum.dots;
    };

export type Step = { slot: number; percent: number; templateRef: TemplateRef<unknown> };

export interface StepperProperties {
  steps: Step[];
  dynamicPercentage?: boolean;
  progressIndicatorProps?: ProgressIndicatorPropertiesType;
  actionProps?: ActionProperties;
}
