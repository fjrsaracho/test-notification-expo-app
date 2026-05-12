import React, { useMemo } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { NotificationPayload } from "../../types/notification.types";
import { formatFullTimestamp } from "../../utils/notification.utils";

type ViewAllModalProps = {
  packageName: string | null;
  allNotifications: ReadonlyArray<NotificationPayload>;
  onClose: () => void;
};

export function ViewAllModal({
  packageName,
  allNotifications,
  onClose,
}: ViewAllModalProps) {
  const filtered = useMemo(() => {
    if (!packageName) return [];
    return [...allNotifications]
      .filter((n) => n.packageName === packageName)
      .sort((a, b) => b.postTime - a.postTime);
  }, [packageName, allNotifications]);

  const appLabel = packageName
    ? (packageName.split(".").pop() ?? packageName)
    : "";

  return (
    <Modal
      visible={!!packageName}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={1}>
              {appLabel}
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>
            {filtered.length} entradas en historial
          </Text>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
          >
            {filtered.length === 0 ? (
              <Text style={styles.empty}>
                Sin entradas en el historial para esta app.
              </Text>
            ) : (
              filtered.map((n, i) => {
                const body = n.bigText || n.text || "—";
                return (
                  <View key={`${n.id}_${n.postTime}_${i}`} style={styles.row}>
                    <Text style={styles.rowTime}>
                      [{formatFullTimestamp(n.postTime)}]
                    </Text>
                    {n.title ? (
                      <Text style={styles.rowSender} numberOfLines={1}>
                        {n.title}
                      </Text>
                    ) : null}
                    <Text style={styles.rowMsg}>{body}</Text>
                  </View>
                );
              })
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#13131F",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderTopWidth: 1,
    borderColor: "#2D3748",
    height: "85%",
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 4,
  },
  title: {
    color: "#E2E8F0",
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    textTransform: "capitalize",
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#2D3748",
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    color: "#A0AEC0",
    fontSize: 13,
    fontWeight: "700",
  },
  subtitle: {
    color: "#4A5568",
    fontSize: 12,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 6,
  },
  row: {
    backgroundColor: "#1E1E2E",
    borderRadius: 8,
    padding: 10,
    gap: 2,
  },
  rowTime: {
    color: "#718096",
    fontSize: 10,
    fontFamily: "monospace",
  },
  rowSender: {
    color: "#7C8CF8",
    fontSize: 12,
    fontWeight: "700",
  },
  rowMsg: {
    color: "#CBD5E0",
    fontSize: 13,
    lineHeight: 18,
  },
  empty: {
    color: "#4A5568",
    fontSize: 13,
    textAlign: "center",
    marginTop: 32,
  },
});
