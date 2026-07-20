import { RemoteApplicationType } from '../enums/remote-application';

export interface BredcrumbProperties {
  id?: string;
  applicationType?: RemoteApplicationType;
  breadcrumbs?: Breadcrumb[];
}

export interface Breadcrumb {
  label: string;
  url: string;
}
