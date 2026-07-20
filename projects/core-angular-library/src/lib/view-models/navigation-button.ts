export interface NavigationButtonProperties {
  label: string;
  iconName?: string;
  action: () => void;
  authenticated?: boolean;
}
