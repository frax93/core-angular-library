import { Type } from '@angular/core';

export interface TableToolbarProperties {
  searchComponent?: Type<unknown> | null;
  buttonComponent?: Type<unknown> | null;
  filterComponent?: Type<unknown> | null;
  onClickButton?: () => void;
  onClickFilter?: () => void;
  buttonCallback?: () => void;
  filterCallback?: () => void;
  searchCallback?: () => void;
  cardWrapper?: boolean;
}
