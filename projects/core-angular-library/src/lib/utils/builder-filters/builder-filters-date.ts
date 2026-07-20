import { DateTime } from 'luxon';
import { FilterNode } from './builder-filters-mongo';
import { Operator } from '../../enums/filter-operators/operator';

export function buildFilterDate(
  keyFragment: string,
  fromDateString?: string,
  toDateString?: string,
  inputFormat: string = 'dd/MM/yyyy HH:mm',
): FilterNode | null {
  const fromDate = fromDateString?.trim()
    ? DateTime.fromFormat(fromDateString, inputFormat).toFormat("yyyy-MM-dd'T'HH:mm:ss")
    : null;

  const toDate = toDateString?.trim()
    ? DateTime.fromFormat(toDateString, inputFormat).toFormat("yyyy-MM-dd'T'HH:mm:ss")
    : null;

  let filterData: FilterNode['filterData'];

  if (fromDate && toDate) {
    filterData = {
      value: fromDate,
      valueA: toDate,
      operator: Operator.BETWEEN,
      logic: 'AND',
    };
  } else if (fromDate) {
    filterData = {
      value: fromDate,
      operator: Operator.GTE,
      logic: 'AND',
    };
  } else if (toDate) {
    filterData = {
      value: toDate,
      operator: Operator.LTE,
      logic: 'AND',
    };
  } else {
    return null;
  }

  return {
    keyFragment,
    filterData,
  };
}
