import type { NotificationPayload } from "../../types/notification.types";

export type NotificationEventSubscription = { remove(): void };

export type NotificationListenerModuleType = {
  isPermissionGranted(): boolean;
  openPermissionSettings(): void;
  getActiveNotifications(): NotificationPayload[];
  addListener(
    eventName: string,
    listener: (data: NotificationPayload) => void,
  ): NotificationEventSubscription;
  removeAllListeners(eventName: string): void;
};

export const NOTIFICATION_EVENTS = {
  POSTED: "onNotificationPosted",
  REMOVED: "onNotificationRemoved",
  CONNECTED: "onListenerConnected",
} as const;

export type NotificationEventName =
  (typeof NOTIFICATION_EVENTS)[keyof typeof NOTIFICATION_EVENTS];
