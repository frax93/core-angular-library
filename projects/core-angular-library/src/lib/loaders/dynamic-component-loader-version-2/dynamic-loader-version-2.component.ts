import {
  Component,
  ViewChild,
  ViewContainerRef,
  Input,
  EventEmitter,
  ComponentRef,
  OnChanges,
  ContentChild,
  TemplateRef,
  Type,
} from '@angular/core';
import { DynamicCache } from '../dynamic-cache/dynamic-cache';
import { environment } from '../../environments/environment';

interface RemoteComponent {
  contentContainer: ViewContainerRef;
}
@Component({
  selector: 'app-dynamic-loader-v2',
  template: '<ng-container #dynamicComponentContainer></ng-container>',
  standalone: true,
})
export class DynamicLoaderVersion2Component<T extends { [k in keyof T]: T[k] }>
  implements OnChanges
{
  @ViewChild('dynamicComponentContainer', { read: ViewContainerRef, static: true })
  protected dynamicComponentContainer!: ViewContainerRef;
  private componentRef!: ComponentRef<never>;
  @Input() internalProjectedContent?: TemplateRef<unknown>;
  @ContentChild(TemplateRef) projectedContent?: TemplateRef<unknown>;
  @Input() inputsAndHandlers?: { [k in keyof T]: T[k] };
  @Input() exposedModule!: string;
  @Input() remoteEntryBaseUrl?: string = environment.mfSharedLibrary.remoteEntry;

  private dynamicCache = DynamicCache.getInstance();

  private subscribeOutputsAndSetInputs() {
    Object.keys(this.inputsAndHandlers!).forEach((name) => {
      const outputEmitter = this.componentRef.instance[name] as EventEmitter<never>;
      if (outputEmitter && outputEmitter instanceof EventEmitter) {
        outputEmitter.subscribe((data) => {
          this.inputsAndHandlers![name as keyof T](data);
        });
      } else {
        this.componentRef.setInput(name, this.inputsAndHandlers![name as keyof T]);
      }
    });
  }

  async ngOnChanges() {
    try {
      const componentType = await this.dynamicCache.loadComponent<Type<never>>(
        this.exposedModule,
        this.exposedModule.toLowerCase(),
        this.remoteEntryBaseUrl,
      );
      if (this.componentRef) {
        this.componentRef.destroy();
      }
      this.componentRef = this.dynamicComponentContainer.createComponent(componentType);
      if (this.inputsAndHandlers) {
        this.subscribeOutputsAndSetInputs();
      }
      // Ottieni il ViewContainerRef del componente remoto
      const viewContainerReference = (this.componentRef.instance as RemoteComponent)
        ?.contentContainer;
      if (
        viewContainerReference &&
        this.projectedContent &&
        viewContainerReference instanceof ViewContainerRef
      ) {
        viewContainerReference.createEmbeddedView(this.projectedContent);
      }
      if (this.internalProjectedContent) {
        this.componentRef.setInput('internalProjectedContent', this.internalProjectedContent);
      }
    } catch (error) {
      console.error('Errore durante il caricamento del modulo remoto:', error);
    }
  }
}
