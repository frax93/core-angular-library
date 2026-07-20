export interface AuthorizationInterface {
  /**
   * Returns a filtered copy of the array, where only items having the proper
   * authorizations are included.
   *
   * @param items the array to filter
   * @param authorizationsKey the key of the array elements that references the
   * authorizations array
   * @returns a new filtered array
   */
  filterByAuthorization<T>(items: T[], authorizationsKey: keyof T): T[];
}

/**
 * Static interface for AuthorizationUtils
 */
export type AuthorizationUtilsStaticInterface = {
  /**
   * Generates an array of authorization strings by combining a given prefix
   * with specified operations and an optional array of scope strings.
   *
   * If no scopes are provided, it returns the operations combined with the prefix.
   * Otherwise it combines each scope with the operations and prefix.
   *
   * @param prefix - The prefix to combine with operations and scopes.
   * @param scopes - Optional array of scope strings to combine.
   * @param operations - Optional array of operations to combine, defaults to ['VIEW', 'INSERT', 'UPDATE'].
   * @returns An array of authorization strings.
   */
  generateAuthorizationsFromKeys(
    prefix: string,
    scopes?: string[],
    operations?: string[],
  ): string[];
};
