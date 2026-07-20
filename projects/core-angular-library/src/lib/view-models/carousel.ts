import { TemplateRef, Type } from '@angular/core';

export interface SlideItem {
  index: number;
  component?: Type<unknown>;
}

export interface CarouselProperties {
  slides: SlideItem[];
  useComponent?: boolean;
  internalProjectedContent: TemplateRef<unknown>;
}
