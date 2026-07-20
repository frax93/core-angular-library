export interface BaseCustomEvent<T> {
  eventName: string;
  payload: T;
  reply?: boolean;
}
