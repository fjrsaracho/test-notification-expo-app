import type { NotificationPayload } from "../types/notification.types";
import type { INotificationRepository } from "./interfaces/INotificationRepository";

export class NotificationHistoryRepository implements INotificationRepository {
  private notifications: NotificationPayload[] = [];

  add(notification: NotificationPayload): void {
    // Deduplicate exact same event (same id + same postTime = Android fired the event twice)
    // but allow same id with different postTime (e.g. new ChatApp message in same conversation)
    const isDuplicate = this.notifications.some(
      (n) => n.id === notification.id && n.postTime === notification.postTime,
    );
    if (!isDuplicate) {
      this.notifications = [notification, ...this.notifications];
    }
  }

  remove(_id: string): void {}

  getAll(): ReadonlyArray<NotificationPayload> {
    return Object.freeze([...this.notifications]);
  }

  clear(): void {
    this.notifications = [];
  }
}
