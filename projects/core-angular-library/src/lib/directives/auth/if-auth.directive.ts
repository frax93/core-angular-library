import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appIfAuth]',
  standalone: true,
})
export class AppIfAuthDirective {
  constructor(
    private templateReference: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef,
  ) {}

  @Input() set appIfAuth(key: string) {
    const value = localStorage.getItem(key);
    if (value) {
      this.viewContainer.createEmbeddedView(this.templateReference);
    } else {
      this.viewContainer.clear();
    }
  }
}
