import { Observable } from 'rxjs';

export interface HttpLoadingInterface {
  /**
   * Observable che emette `true` se ci sono chiamanti che hanno impostato lo stato di caricamento, `false` altrimenti.
   */
  readonly loading$: Observable<boolean>;

  /**
   * Imposta lo stato di caricamento (incrementa il contatore interno).
   */
  setLoading(): void;

  /**
   * Rimuove lo stato di caricamento (decrementa il contatore interno).
   */
  unsetLoading(): void;
}
