import { buildFilters } from './builder-filters';

describe('buildFilters', () => {
  it('returns no filters param for an empty array', () => {
    const parameters = buildFilters([]);
    expect(parameters.has('filters')).toBe(false);
  });

  it('encodes a single filter as fieldName:value', () => {
    const parameters = buildFilters([{ fieldName: 'name', value: 'Mario' }]);
    expect(parameters.get('filters')).toBe('name:Mario');
  });

  it('skips filters with empty/nullish values', () => {
    const parameters = buildFilters([
      { fieldName: 'name', value: 'Mario' },
      { fieldName: 'city', value: '' },
      { fieldName: 'age', value: null },
    ]);
    expect(parameters.getAll('filters')).toEqual(['name:Mario']);
  });
});
