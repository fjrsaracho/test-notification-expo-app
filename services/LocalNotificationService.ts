import * as ExpoNotifications from "expo-notifications";

import type { ILocalNotificationService } from "./interfaces/ILocalNotificationService";

ExpoNotifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export class LocalNotificationService implements ILocalNotificationService {
  async send(title: string, body: string): Promise<void> {
    const { status } = await ExpoNotifications.requestPermissionsAsync();
    if (status !== "granted") {
      return;
    }
    await ExpoNotifications.scheduleNotificationAsync({
      identifier: "test-notification-fixed-id",
      content: { title, body },
      trigger: null,
    });
  }
}
