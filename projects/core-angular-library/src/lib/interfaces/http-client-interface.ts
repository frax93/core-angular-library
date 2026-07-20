import { Observable } from 'rxjs';
import { AbstractRemoteCall } from '../http/remote-calls/abstract-remote-call';

export interface HttpClientInterface {
  execute<TViewModel, TModel>(
    remoteCall: AbstractRemoteCall<TViewModel, TModel>,
  ): Observable<TViewModel | TModel>;
}
