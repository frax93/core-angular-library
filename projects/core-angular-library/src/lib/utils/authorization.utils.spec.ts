import { AuthorizationUtils } from './authorization.utils';

describe('AuthorizationUtils.generateAuthorizationsFromKeys', () => {
  it('combines the prefix with the default operations when no scopes are given', () => {
    expect(AuthorizationUtils.generateAuthorizationsFromKeys('ORDERS')).toEqual([
      'ORDERS_VIEW',
      'ORDERS_INSERT',
      'ORDERS_UPDATE',
    ]);
  });

  it('combines each scope with each operation', () => {
    expect(AuthorizationUtils.generateAuthorizationsFromKeys('ORDERS', ['A', 'B'])).toEqual([
      'ORDERS_A_VIEW',
      'ORDERS_A_INSERT',
      'ORDERS_A_UPDATE',
      'ORDERS_B_VIEW',
      'ORDERS_B_INSERT',
      'ORDERS_B_UPDATE',
    ]);
  });

  it('honours custom operations', () => {
    expect(
      AuthorizationUtils.generateAuthorizationsFromKeys('ORDERS', undefined, ['READ']),
    ).toEqual(['ORDERS_READ']);
  });

  it('treats an empty scope list like no scopes', () => {
    expect(AuthorizationUtils.generateAuthorizationsFromKeys('ORDERS', [])).toEqual([
      'ORDERS_VIEW',
      'ORDERS_INSERT',
      'ORDERS_UPDATE',
    ]);
  });
});
