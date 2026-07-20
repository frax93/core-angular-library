import { Type } from '@angular/core';
import { RemoteApplicationType } from '../enums/remote-application';

export interface TabProperties<T> {
  label: string;
  link?: string;
  component: Type<unknown> | null;
  callback?: (value: T) => void;
}

export interface TabsProperties<T = undefined> {
  tabs: TabProperties<T>[];
  applicationType?: RemoteApplicationType;
  activeTab?: TabProperties<T> | null;
}
