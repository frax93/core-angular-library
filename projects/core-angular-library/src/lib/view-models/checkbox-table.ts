import { Type } from '@angular/core';

export interface CheckboxTableRowProperties {
  id?: string | number;
  actionView?: boolean;
  actionEdit?: boolean;
  actionDelete?: boolean;
  actionDownload?: boolean;
}

export interface CheckboxTableColumnProperties<K extends keyof T, T> {
  id: K;
  label: string;
  width?: string;
  class?: string;
  selectable?: boolean;
  maxWidth?: string;
  hidden?: boolean;
  sortDirection?: 'asc' | 'desc' | null;
}

export interface ReactCellSpec {
  type: unknown;
  props: Record<string, unknown>;
}

export interface CheckboxTableProperties<T extends CheckboxTableRowProperties> {
  // Dati / struttura
  id?: string;
  data: T[];
  columns: CheckboxTableColumnProperties<keyof T, T>[];

  // Paginazione
  itemsPerPage?: number; // default: 5
  currentPage?: number; // default: 1

  // UI
  cardWrapper?: boolean; // default: true
  singleSelection?: boolean; // default: false
  useToggleCompact?: boolean; // default: false

  // Pre-selezioni
  preselectedIds?: Array<string | number>;
  preselectedProp?: keyof T & string;
  isRowPreselected?: (row: T, index: number) => boolean;

  // Azioni (header/menu) – abilita la colonna delle azioni
  actionView?: boolean;
  actionEdit?: boolean;
  actionDelete?: boolean;
  actionDownload?: boolean;

  // Azione custom
  actionComponent?: Type<unknown> | null;

  // Contenitore modale (per posizionamento dropdown)
  modalClassReference?: string | null; // default: 'modal' se non specificato
  modalContainer?: boolean; // default: false

  // Callback “reactive” (chiamate dirette dal componente)
  pageChangeReact?: (page: number) => void;
  itemsPerPageChangeReact?: (itemsPerPage: number) => void;
  visibilityPressReact?: (cell: T, page?: number) => Promise<T>;

  // Event-like callback (se preferisci agganciarti agli eventi @Output)
  pageChange?: (page: number) => void;
  itemsPerPageChange?: (itemsPerPage: number) => void;
  selectedRowsChange?: (selectedItems: T[]) => void;

  // Eventi riga (corrispondono agli @Output view/edit/delete/download)
  view?: (row: T) => void;
  edit?: (row: T) => void;
  delete?: (row: T) => void;
  download?: (row: T) => void;
  emptyTableMessage?: string;
}
