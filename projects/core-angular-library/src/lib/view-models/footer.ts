import { Routes } from '@angular/router';
import { ContactInfo } from './contact-info';
import { SocialLink } from './social-link';
import { OrganizationInfo } from './organization-info';
import { MenuItem } from './menu-item';

export interface FooterProperties {
  useRoutes?: boolean;
  baseUrl?: string;
  logo?: string;
  backgroundColorTopContainerClass?: string;
  backgroundColorBottomContainerClass?: string;
  useRoutesWithHome?: boolean;
  organization?: OrganizationInfo;
  contact?: ContactInfo;
  socialLinks: SocialLink[];
  hasInstitutionalLogos?: boolean;
  routes: Routes;
  menuItemsPolicy?: MenuItem[];
  menuLinksFooter: MenuItem[];
  isLogged?: boolean;
}
