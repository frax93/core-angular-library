export interface DataRoute {
  label: string;
  iconName: string;
  id: string;
  shouldShowSearchInput?: boolean;
  shouldSkipOneElement?: boolean;
  hierarchy?: number;
  authenticated?: boolean;
  authorizations?: string[];
}
