import type { NotificationListenerModuleType } from "../modules/notification-listener/NotificationListenerModule.types";
import { NOTIFICATION_EVENTS } from "../modules/notification-listener/NotificationListenerModule.types";
import type { NotificationPayload } from "../types/notification.types";
import type { INotificationService } from "./interfaces/INotificationService";

export class NotificationService implements INotificationService {
  constructor(private readonly nativeModule: NotificationListenerModuleType) {}

  startListening(
    callback: (notification: NotificationPayload) => void,
  ): () => void {
    const subscription = this.nativeModule.addListener(
      NOTIFICATION_EVENTS.POSTED,
      callback,
    );
    return () => subscription.remove();
  }

  startListeningRemovals(
    callback: (notification: NotificationPayload) => void,
  ): () => void {
    const subscription = this.nativeModule.addListener(
      NOTIFICATION_EVENTS.REMOVED,
      callback,
    );
    return () => subscription.remove();
  }

  startListeningConnected(callback: () => void): () => void {
    const subscription = this.nativeModule.addListener(
      NOTIFICATION_EVENTS.CONNECTED,
      callback as (data: NotificationPayload) => void,
    );
    return () => subscription.remove();
  }

  getActiveNotifications(): NotificationPayload[] {
    return this.nativeModule.getActiveNotifications();
  }
}
