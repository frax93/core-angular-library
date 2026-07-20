export interface EventBusInterface {
  dispatchCustomEvent<T, R>(event: {
    eventName: string;
    payload: T;
    reply: boolean;
  }): Promise<R | void>;

  addCustomEventListener<T, R>(
    eventName: string,
    handler: (
      event: CustomEvent<{ eventName: string; payload: T; reply: boolean }>,
    ) => Promise<R | void>,
  ): void;
}
