import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Tab = "active" | "history";

type TabBarProps = {
  tab: Tab;
  activeCount: number;
  historyCount: number;
  showMenuBtn: boolean;
  menuOpen: boolean;
  menuBtnRef: React.RefObject<View | null>;
  onTabChange: (tab: Tab) => void;
  onMenuPress: () => void;
};

export function TabBar({
  tab,
  activeCount,
  historyCount,
  showMenuBtn,
  menuOpen,
  menuBtnRef,
  onTabChange,
  onMenuPress,
}: TabBarProps) {
  return (
    <View style={styles.tabBar}>
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === "active" && styles.tabSelected]}
          onPress={() => onTabChange("active")}
          activeOpacity={0.8}
        >
          <Text
            style={[styles.tabText, tab === "active" && styles.tabTextSelected]}
          >
            Activas
          </Text>
          <View
            style={[styles.badge, tab === "active" && styles.badgeSelected]}
          >
            <Text style={styles.badgeText}>{activeCount}</Text>
          </View>
          {tab === "active" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tab === "history" && styles.tabSelected]}
          onPress={() => onTabChange("history")}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              tab === "history" && styles.tabTextSelected,
            ]}
          >
            Historial
          </Text>
          <View
            style={[styles.badge, tab === "history" && styles.badgeSelected]}
          >
            <Text style={styles.badgeText}>{historyCount}</Text>
          </View>
          {tab === "history" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {showMenuBtn ? (
        <TouchableOpacity
          ref={menuBtnRef}
          onPress={onMenuPress}
          style={[styles.menuBtn, menuOpen && styles.menuBtnOpen]}
          activeOpacity={0.7}
        >
          <Text style={styles.menuBtnText}>{"\u2630"}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: "#13131F",
    borderBottomWidth: 1,
    borderBottomColor: "#1E1E2E",
  },
  tabs: {
    flex: 1,
    flexDirection: "row",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingTop: 14,
    paddingBottom: 12,
    gap: 7,
    position: "relative",
  },
  tabSelected: {
    backgroundColor: "rgba(124, 140, 248, 0.28)",
  },
  tabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 10,
    right: 10,
    height: 2,
    borderRadius: 2,
    backgroundColor: "#7C8CF8",
  },
  tabText: {
    color: "#4A5568",
    fontSize: 14,
    fontWeight: "600",
  },
  tabTextSelected: {
    color: "#E2E8F0",
    fontSize: 14,
    fontWeight: "700",
  },
  badge: {
    backgroundColor: "#2D3748",
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    minWidth: 22,
    alignItems: "center",
  },
  badgeSelected: {
    backgroundColor: "#7C8CF8",
  },
  badgeText: {
    color: "#E2E8F0",
    fontSize: 11,
    fontWeight: "700",
  },
  menuBtn: {
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: "#2D3748",
    backgroundColor: "#252540",
  },
  menuBtnOpen: {
    backgroundColor: "#7C8CF8",
  },
  menuBtnText: {
    color: "#E2E8F0",
    fontSize: 18,
  },
});
