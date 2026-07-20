export interface ObjectExtensionsInterface {
  /**
   * Traverses the provided object to get the value bound
   * to the given path.
   *
   * @param object - The object to traverse.
   * @param key - The dot-separated path string (e.g. 'a.b.c').
   * @param defaultValue - A default value to return if the path is not found.
   * @returns The value found at the path or the default value.
   */
  getObjectValue<T>(
    object: Record<string, unknown>, // Oppure NestedObject se preferisci
    key: string,
    defaultValue?: T,
  ): T;
}
