/**
 * Application-level service singletons.
 * Instantiated once at module load time so state is preserved across renders.
 */
import { NotificationListenerNativeModule } from "@/modules/notification-listener";
import { NotificationHistoryRepository } from "@/repositories/NotificationHistoryRepository";
import { NotificationRepository } from "@/repositories/NotificationRepository";
import { ChatAppMessageGenerator } from "@/services/ChatAppMessageGenerator";
import { LocalNotificationService } from "@/services/LocalNotificationService";
import { NotificationService } from "@/services/NotificationService";
import { PermissionService } from "@/services/PermissionService";

export const activeRepository = new NotificationRepository();
export const historyRepository = new NotificationHistoryRepository();
export const localNotificationService = new LocalNotificationService();
export const messageGenerator = new ChatAppMessageGenerator();

export const permissionService: PermissionService | null =
  NotificationListenerNativeModule !== null
    ? new PermissionService(NotificationListenerNativeModule)
    : null;

export const notificationService: NotificationService | null =
  NotificationListenerNativeModule !== null
    ? new NotificationService(NotificationListenerNativeModule)
    : null;
