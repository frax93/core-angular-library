import { HttpRequest } from '@angular/common/http';
import { RemoteCallInterface } from '../remote-calls/remote-call.interface';

export type HttpData<TViewModel, TModel> = {
  httpRequest: HttpRequest<TModel>;
  call: RemoteCallInterface<TViewModel, TModel>;
};
