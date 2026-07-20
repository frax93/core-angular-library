import { inject, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation-runtime';
import { environment } from '../../environments/environment';

/**
 * @deprecated use Dynamic Cache
 */
export class DynamicServiceLoader {
  private cache = new Map<string, unknown>();
  private injector: EnvironmentInjector | null = null;
  private _baseUrl: string | undefined | null = null;
  private static instance: DynamicServiceLoader | null = null;

  private constructor(
    injector?: EnvironmentInjector,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ) {
    if (injector) {
      this.injector = injector;
      const selector = document.querySelector('base')?.getAttribute('href') || '';
      const selectorParsed = selector === '/' ? '' : selector;
      this.baseUrl = baseUrl.includes(selectorParsed)
        ? baseUrl.replace(selectorParsed, '')
        : baseUrl;
      console.debug('[DynamicServiceLoader] Inizializzato con injector');
    }
  }

  get baseUrl(): string {
    return this._baseUrl || '';
  }

  set baseUrl(value: string) {
    const selector = document.querySelector('base')?.getAttribute('href') || '';
    console.debug('base href', selector);
    this._baseUrl = (selector === '/' ? '' : selector) + value;
  }

  /**
   * Restituisce l'istanza singleton della classe DynamicServiceLoader. Se injector e'
   * specificato, crea l'istanza con quell'injector. Se injector e' null o non e'
   * specificato, crea l'istanza senza alcun injector.
   *
   * @param {EnvironmentInjector} [injector] injector opzionale per creare l'istanza
   * @returns {DynamicServiceLoader} istanza singleton della classe DynamicServiceLoader
   */
  static getInstance(
    injector?: EnvironmentInjector,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ): DynamicServiceLoader {
    if (!this.instance) {
      this.instance = new DynamicServiceLoader(injector, baseUrl);
    }
    return this.instance;
  }

  /**
   * Carica un servizio esposto da un micro frontend. Se useSingleton e' true, restituisce
   * l'istanza singleton del servizio, altrimenti crea un'istanza every time.
   *
   * @param {string} exposedModule nome del modulo che esporta il servizio
   * @param {string} serviceName nome del servizio da caricare
   * @param {boolean} useSingleton se true, restituisce l'istanza singleton del servizio
   * @returns {Promise<T>} Promise che risolve con l'istanza del servizio
   */
  async load<T>(exposedModule: string, serviceName: string, useSingleton = false): Promise<T> {
    if (this.cache.has(serviceName)) {
      return this.cache.get(serviceName) as T;
    }

    const selector = document.querySelector('base')?.getAttribute('href') || '';
    console.debug('base href', selector);

    const remoteModule = await loadRemoteModule({
      type: 'module',
      remoteEntry: this.baseUrl?.includes(selector)
        ? this.baseUrl || ''
        : selector + this.baseUrl || '',
      exposedModule: './' + exposedModule,
    });

    const serviceClass = remoteModule[exposedModule] || remoteModule.default;

    console.debug(serviceClass, 'serviceClass core');

    if (!serviceClass || typeof serviceClass !== 'function') {
      throw new Error(
        `Export non trovato per "${exposedModule}". Disponibili: ${Object.keys(remoteModule).join(', ')}`,
      );
    }

    if (useSingleton) {
      const instance = serviceClass.getInstance();
      this.cache.set(serviceName, instance);
      return instance;
    }

    const resolved = runInInjectionContext(this.injector!, () => inject(serviceClass));

    this.cache.set(serviceName, resolved);

    return resolved as T;
  }

  /**
   * Returns the instance of the service with the given name. If the service hasn't been loaded before,
   * an error is thrown.
   * @param {string} serviceName the name of the service to get
   * @returns {T} the instance of the service
   */
  get<T>(serviceName: string): T {
    const instance = this.cache.get(serviceName);

    if (!instance) {
      throw new Error(`Servizio "${serviceName}" non è stato caricato.`);
    }
    return instance as T;
  }
}
