import type { NotificationPayload } from "../types/notification.types";
import type { INotificationRepository } from "./interfaces/INotificationRepository";

export class NotificationRepository implements INotificationRepository {
  private notifications: NotificationPayload[] = [];

  add(notification: NotificationPayload): void {
    const existing = this.notifications.findIndex(
      (n) => n.id === notification.id,
    );
    if (existing !== -1) {
      this.notifications = [
        notification,
        ...this.notifications.filter((_, i) => i !== existing),
      ];
    } else {
      this.notifications = [notification, ...this.notifications];
    }
  }

  remove(id: string): void {
    this.notifications = this.notifications.filter((n) => n.id !== id);
  }

  getAll(): ReadonlyArray<NotificationPayload> {
    return Object.freeze([...this.notifications]);
  }

  clear(): void {
    this.notifications = [];
  }
}
