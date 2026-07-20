import { HttpParams } from '@angular/common/http';
import { Operator } from '../../enums/filter-operators/operator';

export interface Filter {
  fieldName: string;
  value: string | null | undefined;
  operator?: Operator;
}

/**
 * Builds an `HttpParams` object from an array of filter definitions.
 *
 * @param {Filter[]} filters - Array of filters, each with a `fieldName`, `value`, and optional `operator`.
 * @returns {HttpParams} An instance containing encoded query parameters.
 *
 * Each filter is encoded as: `filters=fieldName:value[:operator]`.
 * If the operator is present, it is appended after a colon.
 *
 * Example:
 *   filters=name:Mario
 *   filters=age:30:gte
 */
export function buildFilters(filters: Filter[]): HttpParams {
  const result: Record<string, string> = {};

  filters.forEach(({ fieldName, value, operator }) => {
    if (value) {
      result[fieldName] = operator ? `${value}:${operator}` : `${value}`;
    }
  });

  // Costruzione dinamica dei parametri di query
  let parameters = new HttpParams();

  if (filters) {
    Object.values(filters).forEach((item) => {
      if (item.value) {
        let filterString = `${item.fieldName}:${item.value}`;

        if (Array.isArray(item)) {
          filterString = item.join(',');
        }

        if (item.operator) {
          filterString = `${filterString}:${item.operator}`;
        }

        parameters = parameters.append('filters', filterString);
      }
    });
  }

  return parameters;
}
