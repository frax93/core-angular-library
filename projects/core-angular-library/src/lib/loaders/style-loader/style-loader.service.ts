import { environment } from '../../environments/environment';

export class StyleLoaderService {
  /**
   * Loads both the CSS and JS styles asynchronously.
   *
   * In case of any error, it throws an Error with the message 'Error loading styles'.
   */
  static async loadStyles(baseUrl: string = environment.mfSharedLibrary?.baseUrl): Promise<void> {
    try {
      await this.loadStylesCss(baseUrl);
      await this.loadStylesJs(baseUrl);
    } catch {
      throw new Error('Error loading styles');
    }
  }

  /**
   * Loads a CSS stylesheet by creating a <link> element and appending it to the document head.
   * The stylesheet URL is constructed from the base URL specified in the environment configuration.
   * Resolves the promise once the stylesheet is successfully loaded.
   * Rejects the promise if there is an error loading the stylesheet.
   */
  private static loadStylesCss(baseUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const head = document.head;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.addEventListener('load', () => resolve());
      link.addEventListener('error', () => reject());
      link.href = baseUrl + '/styles.css';
      head.append(link);
    });
  }

  /**
   * Loads a JavaScript file by creating a <script> element and appending it to the document body.
   * The script URL is constructed from the base URL specified in the environment configuration.
   * Resolves the promise once the script is successfully loaded.
   * Rejects the promise if there is an error loading the script.
   */
  private static loadStylesJs(baseUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const body = document.body;
      const script = document.createElement('script');
      script.src = baseUrl + '/scripts.js';
      body.append(script);
      script.addEventListener('load', () => resolve());
      script.addEventListener('error', () => reject());
    });
  }
}
