import { Type } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';

export interface RowProperties {
  id?: string | number;
  actionView?: boolean;
  actionEdit?: boolean;
  actionDelete?: boolean;
  actionDownload?: boolean;
  actionComponent?: boolean;
}

export interface ColumnProperties<K extends keyof T, T> {
  id: K;
  label: string;
  width?: string;
  class?: string;
  maxWidth?: string;
  hidden?: boolean;
  sortDirection?: 'asc' | 'desc';
}

export type SortItem = { id: string; sortDirection: 'asc' | 'desc' };

export interface TableProperties<T extends RowProperties> {
  id?: string;
  data: T[];
  columns: ColumnProperties<keyof T, T>[];
  itemsPerPage: number;
  currentPage: number;
  cardWrapper?: boolean;
  actionView?: boolean;
  actionEdit?: boolean;
  actionDelete?: boolean;
  actionDownload?: boolean;
  pageChange?: (page: number) => void;
  pageChangeReact?: (page: number) => void;
  itemsPerPageChangeReact?: (itemsPerPage: number) => void;
  visibilityPressReact?: (cell: T, page?: number) => Promise<T>;
  itemsPerPageChange?: (itemsPerPage: number) => void;
  view?: (row: T) => void;
  edit?: (row: T) => void;
  delete?: (row: T) => void;
  download?: (row: T) => void;
  actionComponent?: Type<unknown>;
  useToggleCompact?: boolean;
  emptyTableMessage?: string;
  enabledSort?: boolean;
  onSort?: (sorts: SortItem[]) => void;
  serverPaginated?: boolean;
  totalItems?: number;
  shouldValidateVisibility?: boolean;
  modalClassReference?: string | null;
  modalContainer?: boolean;
  useManageColumnsVisibility?: boolean;
  columnsForm?: FormGroup;
  columnsArray?: FormArray<FormControl<boolean>>;
}
