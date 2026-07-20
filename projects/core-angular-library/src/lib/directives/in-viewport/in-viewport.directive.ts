/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Directive,
  TemplateRef,
  ViewContainerRef,
  OnInit,
  OnDestroy,
  EmbeddedViewRef,
} from '@angular/core';

@Directive({
  selector: '[appInViewport]',
})
export class InViewportDirective implements OnInit, OnDestroy {
  private observer!: IntersectionObserver;
  private viewRef: EmbeddedViewRef<any> | null = null;

  constructor(
    private templateReference: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    const element = this.viewContainer.element.nativeElement.parentElement;

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!this.viewRef) {
          this.viewRef = this.viewContainer.createEmbeddedView(this.templateReference);
        }
      } else {
        this.viewContainer.clear();
        this.viewRef = null;
      }
    });

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
