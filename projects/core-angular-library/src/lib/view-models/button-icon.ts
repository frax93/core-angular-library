import { Colors } from '../enums/colors';
import { Attributes } from './attribute';

export interface ButtonIconProperties {
  disalbed?: boolean;
  loading?: boolean;
  name?: string;
  color?: Colors;
  class?: string;
  attr?: Attributes;
  useClass?: boolean;
  baseUrl?: string;
  clickEvent?: () => void;
}
