/**
 * Initiates a download of a given Blob object by creating a temporary link element
 * and triggering a click event on it. This effectively saves the Blob data to a file
 * with the specified filename on the user's system.
 *
 * @param {Blob} blob - The Blob object containing the data to be downloaded.
 * @param {string} filename - The name for the file to be downloaded.
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = globalThis.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url || '';
  link.download = filename || '';
  document.body.append(link);
  link.click();
  link.remove();
  globalThis.URL.revokeObjectURL(url);
};
