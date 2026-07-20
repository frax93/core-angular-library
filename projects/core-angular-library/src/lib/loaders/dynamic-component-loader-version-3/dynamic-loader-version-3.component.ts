import {
  ViewChild,
  ViewContainerRef,
  ComponentRef,
  OnChanges,
  ContentChild,
  TemplateRef,
  Type,
  Input,
  EventEmitter,
  Component,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { DynamicCache } from '../dynamic-cache/dynamic-cache';
import { environment } from '../../environments/environment';

interface RemoteComponent {
  contentContainer: ViewContainerRef;
}

@Component({
  selector: 'app-dynamic-loader-v3',
  template: '<ng-container #dynamicComponentContainer></ng-container>',
  standalone: true,
})
export class DynamicLoaderVersion3Component<T extends { [k in keyof T]: T[k] }>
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

  /** mantieni le subscription per non duplicarle */
  private outputSubs = new Map<string, Subscription>();

  private subscribeOutputsAndSetInputs() {
    if (!this.inputsAndHandlers || !this.componentRef) return;

    Object.keys(this.inputsAndHandlers).forEach((name) => {
      const maybeEmitter = this.componentRef.instance[name] as EventEmitter<unknown> | undefined;

      if (maybeEmitter instanceof EventEmitter) {
        // evita doppie subscription
        if (!this.outputSubs.has(name)) {
          const sub = maybeEmitter.subscribe((data) => {
            const handler = this.inputsAndHandlers![name as keyof T];
            if (typeof handler === 'function') {
              (handler as unknown as (argument: unknown) => void)(data);
            }
          });
          this.outputSubs.set(name, sub);
        }
      } else {
        // aggiorna input (anche più volte, non distrugge il componente)
        if (this.inputsAndHandlers) {
          this.componentRef.setInput(name, this.inputsAndHandlers[name as keyof T]);
        }
      }
    });
  }

  private projectContent() {
    const viewContainerReference = (this.componentRef.instance as RemoteComponent)
      ?.contentContainer;
    if (
      viewContainerReference &&
      this.projectedContent &&
      viewContainerReference instanceof ViewContainerRef
    ) {
      // pulisci eventuali viste già proiettate per evitare duplicati
      viewContainerReference.clear();
      viewContainerReference.createEmbeddedView(this.projectedContent);
    }
    if (this.internalProjectedContent) {
      this.componentRef.setInput('internalProjectedContent', this.internalProjectedContent);
    }
  }

  private destroyComponentRef() {
    this.outputSubs.forEach((sub) => sub.unsubscribe());
    this.outputSubs.clear();
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }

  async ngOnChanges() {
    try {
      const componentType = await this.dynamicCache.loadComponent<Type<never>>(
        this.exposedModule,
        this.exposedModule.toLowerCase(),
        this.remoteEntryBaseUrl,
      );

      this.destroyComponentRef();

      this.componentRef = this.dynamicComponentContainer.createComponent(componentType);
      this.subscribeOutputsAndSetInputs();
      this.projectContent();
    } catch (error) {
      console.error('Errore durante il caricamento del modulo remoto:', error);
    }
  }
}
