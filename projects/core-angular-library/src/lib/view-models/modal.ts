import { Type } from '@angular/core';

export interface ModalProperties<T> {
  contentComponent: Type<T>;
  footerComponent?: Type<T>;
  id: string;
  size?: string;
  titleContent: string;
  close?: () => void;
  childCallback?(...arguments_: unknown[]): void;
  open?: boolean;
  componentProps?: Partial<Record<string, unknown>>;
  level?: number;
  closable?: boolean;
}
