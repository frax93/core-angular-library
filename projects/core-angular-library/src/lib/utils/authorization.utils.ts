export class AuthorizationUtils {
  /**
   * Generates an array of authorization strings by combining a prefix with the
   * given operations and an optional list of scopes.
   *
   * - With no scopes: `PREFIX_OP` for each operation.
   * - With scopes: `PREFIX_SCOPE_OP` for each scope/operation pair.
   *
   * @param prefix the authorization prefix
   * @param scopes optional list of scope strings to combine
   * @param operations operations to combine, defaults to VIEW/INSERT/UPDATE
   * @returns the generated authorization strings
   */
  static generateAuthorizationsFromKeys(
    prefix: string,
    scopes?: string[],
    operations: string[] = ['VIEW', 'INSERT', 'UPDATE'],
  ): string[] {
    if (!scopes || scopes.length === 0) {
      return operations.map((op) => `${prefix}_${op}`);
    }

    return scopes.flatMap((scope) => operations.map((op) => `${prefix}_${scope}_${op}`));
  }
}
