import { Routes } from '@angular/router';
import { NavbarItem } from './navbar-item';

export interface NavbarProperties {
  useGreyScaleTheme?: boolean;
  greyScaleColor?: string;
  color?: string;
  useRoutes?: boolean;
  routes?: Routes;
  isLogged?: boolean;
  useRoutesWithHome?: boolean;
  menuItems: NavbarItem[];
}
