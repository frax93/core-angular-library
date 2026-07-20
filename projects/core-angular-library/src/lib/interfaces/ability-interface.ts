/**
 * Service that manages the current user's abilities (granted permissions).
 */
export interface AbilityServiceInterface {
  /**
   * Checks whether the user has the given ability.
   * @param {string} ability the ability to check.
   * @returns {boolean} true if the user has the ability, false otherwise.
   */
  has(ability: string): boolean;

  /**
   * Checks whether the user has at least one of the given abilities.
   * @param {string[]} abilities the abilities to check.
   * @returns {boolean} true if the user has at least one, false otherwise.
   */
  hasSome(abilities: string[]): boolean;

  /**
   * Checks whether the user has all the given abilities.
   * @param {string[]} abilities the abilities to check.
   * @returns {boolean} true if the user has all of them, false otherwise.
   */
  hasAll(abilities: string[]): boolean;
}
