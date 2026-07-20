import { RemoteCallInterface } from '../remote-calls/remote-call.interface';

export abstract class AbstractRemoteCallCache {
  /**
   * Gets the cached parsed response for the given request.
   */
  abstract get<TViewModel, TModel>(remoteCall: RemoteCallInterface<TViewModel, TModel>): TModel;

  /**
   * Caches the parsed response for the given request.
   */
  abstract put<TViewModel, TModel>(
    remoteCall: RemoteCallInterface<TViewModel, TModel>,
    response: TModel,
  ): void;
}
