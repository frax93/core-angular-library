import { Observable } from 'rxjs';

export interface LocalStorageInterface {
  storage$: Observable<Record<string, unknown>>;

  setItem(key: string, value: unknown): void;

  getItem(key: string): unknown;
}
