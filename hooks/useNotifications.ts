import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { INotificationRepository } from "../repositories/interfaces/INotificationRepository";
import type { INotificationService } from "../services/interfaces/INotificationService";
import type { NotificationPayload } from "../types/notification.types";

type UseNotificationsResult = {
  activeNotifications: ReadonlyArray<NotificationPayload>;
  historyNotifications: ReadonlyArray<NotificationPayload>;
  clearHistory: () => void;
};

export function useNotifications(
  notificationService: INotificationService,
  activeRepository: INotificationRepository,
  historyRepository: INotificationRepository,
): UseNotificationsResult {
  const [activeNotifications, setActiveNotifications] = useState<
    ReadonlyArray<NotificationPayload>
  >([]);
  const [historyNotifications, setHistoryNotifications] = useState<
    ReadonlyArray<NotificationPayload>
  >([]);

  const activeRef = useRef(activeRepository);
  activeRef.current = activeRepository;
  const historyRef = useRef(historyRepository);
  historyRef.current = historyRepository;

  const refreshActive = useCallback(() => {
    setActiveNotifications(activeRef.current.getAll());
  }, []);

  const refreshHistory = useCallback(() => {
    setHistoryNotifications(historyRef.current.getAll());
  }, []);

  useEffect(() => {
    // Attempt to load active notifications immediately (service may already be bound)
    const initial = notificationService.getActiveNotifications();
    if (initial.length > 0) {
      initial.forEach((n) => {
        activeRef.current.add(n);
        historyRef.current.add(n);
      });
      refreshActive();
      refreshHistory();
    }

    // Re-fetch once the OS binds the service (handles the cold-start race condition)
    const unsubscribeConnected = notificationService.startListeningConnected(
      () => {
        const snapshot = notificationService.getActiveNotifications();
        snapshot.forEach((n) => {
          activeRef.current.add(n);
          historyRef.current.add(n);
        });
        refreshActive();
        refreshHistory();
      },
    );

    return () => {
      unsubscribeConnected();
    };
  }, [notificationService, refreshActive, refreshHistory]);

  useEffect(() => {
    const unsubscribePosted = notificationService.startListening(
      (notification) => {
        const hasContent =
          !!notification.title || !!notification.text || !!notification.bigText;
        if (!hasContent) return;
        activeRef.current.add(notification);
        historyRef.current.add(notification);
        refreshActive();
        refreshHistory();
      },
    );

    const unsubscribeRemoved = notificationService.startListeningRemovals(
      (notification) => {
        activeRef.current.remove(notification.id);
        refreshActive();
      },
    );

    return () => {
      unsubscribePosted();
      unsubscribeRemoved();
    };
  }, [notificationService, refreshActive, refreshHistory]);

  const clearHistory = useCallback(() => {
    historyRef.current.clear();
    refreshHistory();
  }, [refreshHistory]);

  return useMemo(
    () => ({ activeNotifications, historyNotifications, clearHistory }),
    [activeNotifications, historyNotifications, clearHistory],
  );
}
