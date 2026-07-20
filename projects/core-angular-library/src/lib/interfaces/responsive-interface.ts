// responsive.interfaces.ts
import { BehaviorSubject } from 'rxjs';
import { MediaBreakpointEnum } from '../enums/media-breakpoint';

/**
 * Definisce le dimensioni minime e massime di un breakpoint.
 */
export interface MediaBreakpointSizes {
  minSize: number;
  maxSize: number;
}

/**
 * Mappa dei breakpoint e delle relative dimensioni.
 */
export type MediaBreakpoints = {
  [breakpoint in MediaBreakpointEnum]: MediaBreakpointSizes;
};

/**
 * Interfaccia per il servizio ResponsiveService.
 */
export interface ResponsiveInterface {
  screenWidth$: BehaviorSubject<number>;
  mediaBreakpoint$: BehaviorSubject<MediaBreakpointEnum>;
}
