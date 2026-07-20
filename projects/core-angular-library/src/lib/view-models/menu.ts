export interface Item {
  shouldNotShowItem: boolean;
  label: string;
  path: string;
  children: Item[];
}
export interface MenuProperties {
  items: Item[];
  parentPath: string;
  basePath: string;
}
