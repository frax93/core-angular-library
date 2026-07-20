import { Observable } from 'rxjs';

/**
 * Minimal, generic authenticated user. Consumers parameterize `TUser` with
 * their own shape; the only field the library relies on is `authorizations`
 * (the list of permission keys granted to the user).
 */
export interface AuthUser {
  authorizations: string[];
  [key: string]: unknown;
}

/**
 * Generic authentication payload stored/retrieved by the auth service.
 */
export interface AuthData<TUser extends AuthUser = AuthUser> {
  token: string;
  user: TUser;
}

export interface AuthenticationInterface<TUser extends AuthUser = AuthUser> {
  /**
   * Persists the authentication data (pass `null` to clear it).
   */
  setData(value: AuthData<TUser> | null): void;

  /**
   * Returns the authentication token, if available.
   */
  getToken(): string | undefined;

  /**
   * Returns all the stored authentication data.
   */
  getData(): AuthData<TUser> | null;

  /**
   * Emits whenever the authentication data changes.
   */
  subscribeToAuthChanges(): Observable<AuthData<TUser> | null>;
}
