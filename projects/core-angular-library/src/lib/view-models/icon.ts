import { IconSize } from '../enums/icon-size';
import { Attributes } from './attribute';

export interface Icon {
  iconName: string;
  iconColor: string;
  iconTitle?: string;
}

export interface IconProperties {
  name: string;
  size?: IconSize;
  color?: string;
  useClass?: boolean;
  colorClass?: string;
  attr?: Attributes;
}
