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
} from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation-runtime';
import { ConfigService } from '../dynamic-config.service';
import { AppConfig, MicroFrontendConfig } from '../../view-models/app-configuration';
import { environment } from '../../environments/environment';

interface RemoteComponent {
  contentContainer: ViewContainerRef;
}

/**
 * @deprecated use version 2
 */
@Component({
  selector: 'app-dynamic-loader',
  template: '<ng-container #dynamicComponentContainer></ng-container>',
  standalone: true,
})
export class DynamicLoaderComponent<T extends { [k in keyof T]: T[k] }> implements OnChanges {
  @ViewChild('dynamicComponentContainer', { read: ViewContainerRef, static: true })
  dynamicComponentContainer!: ViewContainerRef;

  componentRef!: ComponentRef<never>;

  @Input() internalProjectedContent?: TemplateRef<unknown>;

  @Input() remoteEntry?: string = 'mfSharedLibrary';

  @Input() baseUrl: undefined | string = undefined;

  remoteModuleEntry?: string;

  @ContentChild(TemplateRef) projectedContent?: TemplateRef<unknown>;

  @Input() inputsAndHandlers?: { [k in keyof T]: T[k] };

  @Input() exposedModule!: string;

  constructor(private configService: ConfigService) {
    console.debug('Init Dynamic Loader Component V1');
    const selector = document.querySelector('base')?.getAttribute('href') || '';
    const basePath = selector === '/' ? '' : selector;

    console.debug(
      'config-service',
      (
        this.configService.getProperty(
          (this.remoteEntry as keyof AppConfig) || 'mfSharedLibrary',
        ) as MicroFrontendConfig
      )?.remoteEntry,
    );

    console.debug('environment', environment);

    this.remoteModuleEntry =
      this.baseUrl ??
      ((
        this.configService.getProperty(
          (this.remoteEntry as keyof AppConfig) || 'mfSharedLibrary',
        ) as MicroFrontendConfig
      )?.remoteEntry ||
        environment.mfSharedLibrary?.remoteEntry);

    if (basePath) {
      console.debug('base-path if', basePath);
      console.debug('remote-module-entry if', this.remoteModuleEntry);
      const relativePath = this.remoteModuleEntry.includes(basePath)
        ? this.remoteModuleEntry.replace(basePath, '')
        : this.remoteModuleEntry;
      console.debug('relativePath if', relativePath);
      this.remoteModuleEntry = basePath + relativePath;
      console.debug('remote-module-entry if', this.remoteModuleEntry);
    }

    console.debug('base-path', basePath);
    console.debug('remote-module-entry', this.remoteModuleEntry);
  }

  async ngOnChanges() {
    try {
      console.debug('remote-module-entry onChanges', this.remoteModuleEntry);
      console.debug('exposed-module onChanges', this.exposedModule);

      // Carica il modulo remoto dinamicamente prima volta
      const remoteModule = await loadRemoteModule({
        type: 'module',
        remoteEntry: this.remoteModuleEntry || '',
        exposedModule: './' + this.exposedModule,
      });
      // Ottieni il tipo di componente dal modulo remoto
      if (this.componentRef) {
        this.componentRef.destroy();
      }
      const componentType = remoteModule[this.exposedModule];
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
}
