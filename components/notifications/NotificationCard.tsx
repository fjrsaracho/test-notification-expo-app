import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import type { NotificationPayload } from "../../types/notification.types";
import {
    formatTimestamp,
    getAppLabel,
    getAvatarColor,
} from "../../utils/notification.utils";

type NotificationCardProps = {
  notification: NotificationPayload;
  isExpanded: boolean;
  onToggle: () => void;
  onViewAll?: () => void;
};

export const NotificationCard = memo(function NotificationCard({
  notification,
  isExpanded,
  onToggle,
  onViewAll,
}: NotificationCardProps) {
  const appLabel = getAppLabel(notification.packageName);
  const avatarColor = getAvatarColor(notification.packageName);
  const avatarLetter = appLabel[0]?.toUpperCase() ?? "?";
  const displayText = notification.bigText || notification.text;

  return (
    <TouchableOpacity
      style={[styles.card, isExpanded && styles.cardExpanded]}
      onPress={onToggle}
      activeOpacity={0.85}
    >
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{avatarLetter}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.appName} numberOfLines={1}>
            {appLabel}
          </Text>
          <Text style={styles.timestamp}>
            {formatTimestamp(notification.postTime)}
          </Text>
        </View>

        {notification.title ? (
          <Text style={styles.title} numberOfLines={isExpanded ? undefined : 1}>
            {notification.title}
          </Text>
        ) : null}

        {displayText ? (
          <Text style={styles.text} numberOfLines={isExpanded ? undefined : 2}>
            {displayText}
          </Text>
        ) : null}

        {isExpanded ? (
          <View style={styles.expandedInfo}>
            <Text style={styles.expandedRow}>
              <Text style={styles.expandedLabel}>App </Text>
              {notification.packageName}
            </Text>
            {notification.subText ? (
              <Text style={styles.expandedRow}>
                <Text style={styles.expandedLabel}>Sub </Text>
                {notification.subText}
              </Text>
            ) : null}
            {notification.notificationId !== 0 ? (
              <Text style={styles.expandedRow}>
                <Text style={styles.expandedLabel}>ID </Text>
                {notification.notificationId}
              </Text>
            ) : null}
            {notification.groupKey ? (
              <Text style={styles.expandedRow} numberOfLines={1}>
                <Text style={styles.expandedLabel}>Grupo </Text>
                {notification.groupKey}
              </Text>
            ) : null}
            {notification.ongoing ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>persistente</Text>
              </View>
            ) : null}
            {onViewAll ? (
              <TouchableOpacity
                style={styles.viewAllBtn}
                onPress={(e) => {
                  e.stopPropagation();
                  onViewAll();
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.viewAllText}>Ver todo de esta app</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#1E1E2E",
    borderRadius: 10,
    padding: 10,
    marginBottom: 6,
    gap: 10,
    elevation: 2,
  },
  cardExpanded: {
    backgroundColor: "#252538",
    borderWidth: 1,
    borderColor: "#3D4A6A",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  avatarText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    gap: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  appName: {
    color: "#A0AEC0",
    fontSize: 11,
    fontWeight: "700",
    flex: 1,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  timestamp: {
    color: "#4A5568",
    fontSize: 10,
    flexShrink: 0,
  },
  title: {
    color: "#E2E8F0",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 1,
  },
  text: {
    color: "#A0AEC0",
    fontSize: 12,
    lineHeight: 17,
    marginTop: 1,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#2D3748",
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginTop: 3,
  },
  badgeText: {
    color: "#718096",
    fontSize: 9,
    fontWeight: "600",
  },
  expandedInfo: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#2D3748",
    gap: 3,
  },
  expandedRow: {
    color: "#4A5568",
    fontSize: 10,
    fontFamily: "monospace",
  },
  expandedLabel: {
    color: "#718096",
    fontWeight: "700",
  },
  viewAllBtn: {
    marginTop: 8,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#1A2B3C",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#2D4A6A",
  },
  viewAllText: {
    color: "#7C8CF8",
    fontSize: 11,
    fontWeight: "600",
  },
});
