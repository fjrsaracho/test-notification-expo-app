import { requireNativeModule } from "expo-modules-core";
import { Platform } from "react-native";

import type { NotificationListenerModuleType } from "./NotificationListenerModule.types";

export const NotificationListenerNativeModule: NotificationListenerModuleType | null =
  Platform.OS === "android"
    ? requireNativeModule<NotificationListenerModuleType>(
        "NotificationListener",
      )
    : null;
