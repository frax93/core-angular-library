import { MediaBreakpointEnum } from '../enums/media-breakpoint';

export type MediaBreakpoint = {
  [mb in MediaBreakpointEnum]: {
    minSize: number;
    maxSize: number;
  };
};

export const mediaBreakpoints: MediaBreakpoint = {
  [MediaBreakpointEnum.XS]: { minSize: 0, maxSize: 575 },
  [MediaBreakpointEnum.SM]: { minSize: 576, maxSize: 767 },
  [MediaBreakpointEnum.MD]: { minSize: 768, maxSize: 991 },
  [MediaBreakpointEnum.LG]: { minSize: 992, maxSize: 1199 },
  [MediaBreakpointEnum.XL]: { minSize: 1200, maxSize: 1599 },
  [MediaBreakpointEnum.XXL]: { minSize: 1600, maxSize: Infinity },
};
