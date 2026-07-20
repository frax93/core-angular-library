import { MenuItem } from './menu-item';
import { OrganizationInfo } from './organization-info';

export interface HeaderProperties {
  baseUrl?: string;
  organizationName?: string;
  isVisibleLanguages?: boolean;
  isVisibleSocials?: boolean;
  isVisibleSearch?: boolean;
  useGreyScaleTheme?: boolean;
  greyScaleColor?: string;
  color?: string;
  logo?: string;
  organization?: OrganizationInfo;
  isVisibleLogin?: boolean;
  isExtendedLayout?: boolean;
  slimHeaderMenuLinks?: MenuItem[];
  loginButtonUrl?: string;
  login?: () => void;
  isLogged?: boolean;
  userName?: string;
  logout?: () => void;
  profileEditShouldVisible?: boolean;
  profileEditUrl?: string;
  onLogin?: () => void;
  onLogOut?: () => void;
}
