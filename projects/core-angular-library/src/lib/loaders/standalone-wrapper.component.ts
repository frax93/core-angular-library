import { Component } from '@angular/core';
import { OnInit, ViewChild, ViewContainerRef, ComponentRef, Injector } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-standalone-webcomponent-wrapper',
  standalone: true,
  template: `<ng-template #vc></ng-template>`,
})
export class StandaloneWebWrapperComponent implements OnInit {
  @ViewChild('vc', { read: ViewContainerRef, static: true }) vc!: ViewContainerRef;

  private componentRef?: ComponentRef<unknown>;

  options?: unknown;

  constructor(
    private route: ActivatedRoute,
    private injector: Injector,
  ) {}

  async ngOnInit() {
    // Prendo i dati da route.data
    this.options = this.route.snapshot.data;

    // Carico dinamicamente il WebComponentWrapper
    const module_ = await import('@angular-architects/module-federation-tools');
    const WebComponentWrapper = module_.WebComponentWrapper;

    // Creo dinamicamente il componente
    this.vc.clear();
    this.componentRef = this.vc.createComponent(WebComponentWrapper, {
      injector: this.injector,
    });

    // Passo i dati
    (this.componentRef.instance as { data: unknown }).data = this.options;
  }
}
