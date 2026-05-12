import React from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmitNotificationButton } from "@/components/notifications/EmitNotificationButton";
import { EmptyState } from "@/components/notifications/EmptyState";
import { NotificationList } from "@/components/notifications/NotificationList";
import { PermissionRequest } from "@/components/notifications/PermissionRequest";
import { useNotifications } from "@/hooks/useNotifications";
import { usePermission } from "@/hooks/usePermission";
import {
  activeRepository,
  historyRepository,
  localNotificationService,
  messageGenerator,
  notificationService,
  permissionService,
} from "@/services/container";

export default function NotificationsScreen() {
  if (Platform.OS !== "android") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <EmptyState />
      </SafeAreaView>
    );
  }

  return <AndroidScreen />;
}

function AndroidScreen() {
  const { hasPermission, isChecking, openSettings } = usePermission(
    permissionService!,
  );

  const { activeNotifications, historyNotifications, clearHistory } =
    useNotifications(notificationService!, activeRepository, historyRepository);

  if (isChecking || hasPermission === null) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#3182CE" />
        </View>
      </SafeAreaView>
    );
  }

  if (!hasPermission) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <PermissionRequest onOpenSettings={openSettings} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <NotificationList
        activeNotifications={activeNotifications}
        historyNotifications={historyNotifications}
        onClearHistory={clearHistory}
      />
      <EmitNotificationButton
        notificationService={localNotificationService}
        messageGenerator={messageGenerator}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0D0D1A",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
