import { IconSize } from '../enums/icon-size';

export interface ButtonProperties {
  styleType?: 'primary' | 'secondary' | 'danger' | 'warning';
  buttonType?: 'button' | 'submit' | 'reset';
  disalbed?: boolean;
  label?: string;
  iconName?: string;
  iconColor?: string;
  iconSize?: IconSize;
  iconPosition?: 'left' | 'right';
  classes?: string;
  clicked?: (event: MouseEvent) => void;
}
