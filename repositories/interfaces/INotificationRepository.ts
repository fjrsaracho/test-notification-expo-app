import type { NotificationPayload } from "../../types/notification.types";

export interface INotificationRepository {
  add(notification: NotificationPayload): void;
  remove(id: string): void;
  getAll(): ReadonlyArray<NotificationPayload>;
  clear(): void;
}
