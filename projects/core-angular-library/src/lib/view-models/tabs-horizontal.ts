import { TemplateRef, Type } from '@angular/core';
import { RemoteApplicationType } from '../enums/remote-application';
import { Icon } from './icon';

/**
 * @deprecated use version 2
 */
export type TabItem<T = undefined> = {
  label: string;
  link?: string;
  iconName?: string;
  iconColor?: string;
  component?: Type<unknown>;
  disabled?: boolean;
  data: T;
  callback?: (value: T) => void;
  icons?: Icon[];
  iconTitle?: string;
};

/**
 * @deprecated use version 2
 */
export interface TabsHorizontalProperties<T = undefined> {
  tabs: TabItem<T>[];
  useComponent: boolean;
  internalProjectContent?: TemplateRef<unknown>;
  useIcons?: boolean;
  selectTab?: (index: number) => void;
  activeIndex?: number;
  applicationType?: RemoteApplicationType;
  activeTab?: TabItem<T> | null;
}

export type TabItemVersion2<T = undefined> = {
  label: string;
  link?: string;
  icons?: Icon[];
  component?: Type<unknown>;
  disabled?: boolean;
  data?: T;
  callback?: (value: T) => void;
  iconTitle?: string;
};

export interface TabsHorizontalVersion2Properties<T = undefined> {
  tabs: TabItemVersion2<T>[];
  useComponent: boolean;
  internalProjectContent?: TemplateRef<unknown>;
  useIcons?: boolean;
  selectTab?: (index: number) => void;
  activeIndex?: number;
  applicationType?: RemoteApplicationType;
  activeTab?: TabItemVersion2<T> | null;
}
