import { inject, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation-runtime';
import { environment } from '../../environments/environment';

// Estensione del tipo globale per TypeScript
declare global {
  interface GlobalThis {
    __MF_SHARED_CACHE__?: Record<string, Map<string, unknown>>;
  }
}

interface Singleton<T> {
  getInstance(): T;
}

export class DynamicCache {
  static DYNAMIC_SERVICE_LOADER_CACHE_KEY = 'DYNAMIC_SERVICE_LOADER_CACHE_KEY';
  static DYNAMIC_COMPONENT_LOADER_CACHE_KEY = 'DYNAMIC_COMPONENT_LOADER_CACHE_KEY';
  static DYNAMIC_SINGLETON_LOADER_CACHE_KEY = 'DYNAMIC_SINGLETON_LOADER_CACHE_KEY';
  private static instance: DynamicCache | null = null;

  private injector: EnvironmentInjector | null = null;

  private constructor(injector?: EnvironmentInjector) {
    if (injector) {
      this.injector = injector;
      console.debug('[DynamicCache] Inizializzato con injector');
    }

    // Inizializza struttura globale solo la prima volta
    const globalCache = globalThis as GlobalThis;

    if (!globalCache.__MF_SHARED_CACHE__) {
      globalCache.__MF_SHARED_CACHE__ = {};
    }

    // Inizializza la mappa per DYNAMIC_SERVICE_LOADER_CACHE_KEY se non esiste
    if (!globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SERVICE_LOADER_CACHE_KEY]) {
      globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SERVICE_LOADER_CACHE_KEY] = new Map<
        string,
        unknown
      >();
      console.debug(
        '[DynamicCache] Mappa globale creata per SERVICE',
        globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SERVICE_LOADER_CACHE_KEY],
      );
    }

    // Inizializza la mappa per DYNAMIC_COMPONENT_LOADER_CACHE_KEY se non esiste
    if (!globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_COMPONENT_LOADER_CACHE_KEY]) {
      globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_COMPONENT_LOADER_CACHE_KEY] = new Map<
        string,
        unknown
      >();
      console.debug(
        '[DynamicCache] Mappa globale creata per COMPONENT',
        globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_COMPONENT_LOADER_CACHE_KEY],
      );
    }

    // Inizializza la mappa per DYNAMIC_SINGLETON_LOADER_CACHE_KEY se non esiste
    if (!globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SINGLETON_LOADER_CACHE_KEY]) {
      globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SINGLETON_LOADER_CACHE_KEY] = new Map<
        string,
        unknown
      >();
      console.debug(
        '[DynamicCache] Mappa globale creata per SINGLETON',
        globalCache.__MF_SHARED_CACHE__[DynamicCache.DYNAMIC_SINGLETON_LOADER_CACHE_KEY],
      );
    }
  }

  /**
   * Ritorna la mappa cache globale per la chiave definita.
   */
  private getCache(key: string): Map<string, unknown> {
    return (globalThis as GlobalThis).__MF_SHARED_CACHE__![key]!;
  }

  static getInstance(injector?: EnvironmentInjector): DynamicCache {
    if (!this.instance) {
      this.instance = new DynamicCache(injector);
    }
    return this.instance;
  }

  private async loadModule<T>(
    exposedModule: string,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ): Promise<new (...arguments_: unknown[]) => T> {
    const selector = document.querySelector('base')?.getAttribute('href') || '';

    console.debug('[DynamicCache] base href', selector);

    const selectorParsed = selector === '/' ? '' : selector;

    console.debug('[DynamicCache] base href parsed', selectorParsed);

    console.debug('[DynamicCache] baseUrl', baseUrl);

    const remoteModule = await loadRemoteModule({
      type: 'module',
      remoteEntry: baseUrl?.includes(selectorParsed)
        ? baseUrl || ''
        : selectorParsed + baseUrl || '',
      exposedModule: './' + exposedModule,
    });

    const module = remoteModule[exposedModule] || remoteModule.default;

    if (!module || typeof module !== 'function') {
      throw new Error(
        `Export non trovato per "${exposedModule}". Disponibili: ${Object.keys(remoteModule).join(', ')}`,
      );
    }

    return module as new (...arguments_: unknown[]) => T;
  }

  async loadService<T>(
    exposedModule: string,
    moduleName: string,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ): Promise<T> {
    const cache = this.getCache(DynamicCache.DYNAMIC_SERVICE_LOADER_CACHE_KEY);

    if (cache.has(moduleName)) {
      return cache.get(moduleName) as T;
    }

    const ServiceClass = await this.loadModule<T>(exposedModule, baseUrl);

    const resolved = runInInjectionContext(this.injector!, () => inject(ServiceClass));
    cache.set(moduleName, resolved);
    return resolved;
  }

  async loadComponent<T>(
    exposedModule: string,
    moduleName: string,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ): Promise<T> {
    const cache = this.getCache(DynamicCache.DYNAMIC_COMPONENT_LOADER_CACHE_KEY);

    if (cache.has(moduleName)) {
      return cache.get(moduleName) as T;
    }

    const module = await this.loadModule<T>(exposedModule, baseUrl);

    cache.set(moduleName, module);
    return module as T;
  }

  async loadSingleton<T>(
    exposedModule: string,
    moduleName: string,
    baseUrl: string = environment.mfSharedLibrary.remoteEntry,
  ): Promise<T> {
    const cache = this.getCache(DynamicCache.DYNAMIC_SINGLETON_LOADER_CACHE_KEY);

    if (cache.has(moduleName)) {
      return cache.get(moduleName) as T;
    }

    const module = await this.loadModule(exposedModule, baseUrl);

    if (typeof (module as unknown as Singleton<T>).getInstance !== 'function') {
      throw new TypeError(`Il modulo "${moduleName}" non espone un metodo getInstance().`);
    }

    const instance = (module as unknown as Singleton<T>).getInstance();
    cache.set(moduleName, instance);
    return instance;
  }

  get<T>(moduleName: string, key: string): T {
    const cache = this.getCache(key);

    const instance = cache.get(moduleName);
    if (!instance) {
      throw new Error(`Servizio "${moduleName}" non è stato caricato.`);
    }

    return instance as T;
  }
}
