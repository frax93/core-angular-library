export interface NavbarItem {
  hasChildren: boolean;
  children?: NavbarItem[];
  route: string;
  label: string;
}
