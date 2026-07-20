export interface SidebarItem {
  shouldNotShowItem: boolean;
  label: string;
  path: string;
  children: SidebarItem[];
}

export interface RecursiveSidebarProperties {
  hasHomeItem?: boolean;
  items: SidebarItem[];
  parentPath?: string;
  level?: number;
}
