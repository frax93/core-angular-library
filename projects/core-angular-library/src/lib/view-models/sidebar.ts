export interface SidebarItem {
  shouldNotShowItem: boolean;
  label: string;
  path: string;
  children: SidebarItem[];
}
export interface SidebarProperties {
  items: SidebarItem[];
  parentPath: string;
  hasHomeItem: boolean;
  toggled?: CallableFunction;
  isOpen?: boolean;
}
