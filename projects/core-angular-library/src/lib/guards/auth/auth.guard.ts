import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { DynamicCache } from '../../loaders/dynamic-cache/dynamic-cache';
import { LocalStorageInterface } from '../../interfaces/local-storage-interface';
import { EventBusInterface } from '../../interfaces/event-bus-interface';
import { ToastTypes } from '../../enums/toast-types/toast-types';
import { AuthData } from '../../../public-api';

export const AuthGuard = () => {
  const router = inject(Router);
  const dynamicCache = DynamicCache.getInstance();
  const localStorageService = dynamicCache.get<LocalStorageInterface>(
    'localStorageService',
    DynamicCache.DYNAMIC_SERVICE_LOADER_CACHE_KEY,
  );
  const eventBus = dynamicCache.get<EventBusInterface>(
    'eventBus',
    DynamicCache.DYNAMIC_SINGLETON_LOADER_CACHE_KEY,
  );

  try {
    const authData = localStorageService.getItem('auth') as AuthData;
    if (!authData || !authData.token) {
      throw new Error('Missing or invalid token');
    }
    return true;
  } catch {
    eventBus.dispatchCustomEvent({
      eventName: 'notification-open-event',
      payload: {
        openNotification: true,
        toastType: ToastTypes.WARNING,
        titleContent: '',
        message: 'You need to sign in before navigating the application',
        useTimer: true,
      },
      reply: false,
    });
    router.navigateByUrl('/login');
    return false;
  }
};
