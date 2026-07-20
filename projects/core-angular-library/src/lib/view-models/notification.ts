import { ToastTypes } from '../../public-api';
import { BaseCustomEvent } from './event-bus';

export interface NotificationToastEvent extends BaseCustomEvent<NotificationProperties> {
  eventName: string;
}

export interface NotificationProperties {
  id: string;
  disableEnterAnimation?: boolean;
  titleContent: string;
  message: string;
  openNotification: boolean;
  useTimer: boolean;
  toastType: ToastTypes;
  fullWidth?: boolean;
  eventCloseCb?: (event: NotificationToastEvent) => void;
  callbackClose?: () => void;
}
