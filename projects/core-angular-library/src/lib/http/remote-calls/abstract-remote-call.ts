import { HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { HttpMethod } from '../enums/http-method.enum';
import { HttpResponseType } from '../enums/http-response-type.enum';
import { RemoteCallInterface } from './remote-call.interface';
import { BaseTransformer } from '../transformers/base-trasformer';

export abstract class AbstractRemoteCall<TViewModel, TModel>
  implements RemoteCallInterface<TViewModel, TModel>
{
  /**
   * @inheritdoc
   */
  body = {} as TViewModel | TModel;
  /**
   * @inheritdoc
   */
  withCredentials = false;

  /**
   * @inheritdoc
   */
  responseType: HttpResponseType = HttpResponseType.json;

  /**
   * @inheritdoc
   */
  contentProperty: string | undefined | null = 'body';

  /**
   * @inheritdoc
   */
  maxAge = 0;

  /**
   * @inheritdoc
   */
  retryAttemptCount = 0;

  /**
   * @inheritdoc
   */
  retryDelay = 500;

  /**
   * The base url of the call.
   */
  abstract baseUrl: string;

  /**
   * @inheritdoc
   */
  abstract relativePath: string;

  /**
   * @inheritdoc
   */
  abstract method: HttpMethod;

  /**
   * @inheritDoc
   */
  getHeaders(): HttpHeaders {
    return new HttpHeaders();
  }

  /**
   * @inheritDoc
   */
  getQuery(): HttpParams {
    return new HttpParams();
  }

  /**
   * @inheritDoc
   */
  getBody(): TViewModel | TModel {
    return (
      this.trasformer?.toModel(this.body as TViewModel | TModel) ||
      (this.body as TViewModel | TModel)
    );
  }

  /**
   * @inheritDoc
   */
  getContext(): HttpContext {
    return new HttpContext();
  }

  trasformer?: BaseTransformer<TViewModel, TModel>;
}
