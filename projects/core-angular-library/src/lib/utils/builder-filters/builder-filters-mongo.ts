/**
 * Definisce la struttura del filtro annidato.
 */
export interface FilterNode {
  keyFragment: string;
  filterData?: {
    value: string;
    valueA?: string;
    operator: string;
    logic: string;
  };
  param?: FilterNode;
}

/**
 * Costruisce un array di filtri annidati.
 * @param filters Array di filtri annidati.
 * @returns Un array di oggetti con la struttura dei filtri applicati.
 */
export function buildFiltersMongo(filters: FilterNode[]): FilterNode[] {
  return filters.filter((filter) => filter !== null);
}
