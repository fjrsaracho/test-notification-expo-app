import type { NotificationPayload } from "../../types/notification.types";

export interface INotificationService {
  startListening(
    callback: (notification: NotificationPayload) => void,
  ): () => void;

  startListeningRemovals(
    callback: (notification: NotificationPayload) => void,
  ): () => void;

  startListeningConnected(callback: () => void): () => void;

  getActiveNotifications(): NotificationPayload[];
}
