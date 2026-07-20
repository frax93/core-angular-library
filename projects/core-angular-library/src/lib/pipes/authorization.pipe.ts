import { Pipe, PipeTransform } from '@angular/core';
import { DynamicServiceLoader } from '../loaders/dynamic-service-loader/dynamic-service-loader';
import { AuthData, AuthenticationInterface } from '../interfaces/authentication-interface';

@Pipe({
  name: 'authorizationFilter',
  standalone: true,
  pure: false,
})
export class AuthorizationFilterPipe implements PipeTransform {
  private readonly dynamicServiceLoader = DynamicServiceLoader.getInstance();

  private readonly authService =
    this.dynamicServiceLoader.get<AuthenticationInterface>('authenticationService');

  transform<T>(items: T[], authorizationsKey: keyof T = 'authorizations' as keyof T): T[] {
    const authData: AuthData | null = this.authService.getData();

    if (!items || !authData?.user?.authorizations) {
      return [];
    }

    const userAuthorizations = authData.user.authorizations;

    return items.filter((item) => {
      const auths = item[authorizationsKey];
      if (!Array.isArray(auths)) return false;

      return auths.some((auth) => typeof auth === 'string' && userAuthorizations.includes(auth));
    });
  }
}
