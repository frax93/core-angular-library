export type MicroFrontendConfig = {
  baseUrl: string;
  remoteEntry: string;
};
export type MicroServiceConfig = {
  baseUrl: string;
};
/**
 * Application configuration. Remote micro-frontends and micro-services are
 * addressed by arbitrary keys via the index signature, so the shape stays
 * agnostic of any specific application.
 */
export interface AppConfig {
  apiUrl?: string;
  production: boolean;
  [key: string]: MicroFrontendConfig | MicroServiceConfig | string | boolean | undefined;
}
