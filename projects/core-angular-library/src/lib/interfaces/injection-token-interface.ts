import { HttpContextCustomToken } from '../../public-api';
import { HttpContextToken } from '@angular/common/http';

export interface InjectionTokenInterface {
  getSkipHandler(token: HttpContextCustomToken): HttpContextToken<boolean>;
}
