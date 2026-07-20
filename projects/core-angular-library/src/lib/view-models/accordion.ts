import { Icon } from './icon';

export interface AccordionProperties {
  id: string;
  title?: string;
  expanded?: boolean;
  iconName?: string;
  iconColor?: string;
  useIcons?: boolean;
  iconTitle?: string;
  toggleAccordion?: () => void;
  icons?: Icon[];
}
