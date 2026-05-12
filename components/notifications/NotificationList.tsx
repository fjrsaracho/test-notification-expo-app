import React, { useCallback, useRef, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import type { NotificationPayload } from "../../types/notification.types";
import { TabBar } from "../ui/TabBar";
import { ActionsMenu } from "./ActionsMenu";
import { EmptyState } from "./EmptyState";
import { NotificationCard } from "./NotificationCard";
import { ViewAllModal } from "./ViewAllModal";

type Tab = "active" | "history";

type NotificationListProps = {
  activeNotifications: ReadonlyArray<NotificationPayload>;
  historyNotifications: ReadonlyArray<NotificationPayload>;
  onClearHistory: () => void;
};

const keyExtractor = (item: NotificationPayload, index: number) =>
  `${item.id}_${item.postTime}_${index}`;

export function NotificationList({
  activeNotifications,
  historyNotifications,
  onClearHistory,
}: NotificationListProps) {
  const [tab, setTab] = useState<Tab>("active");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hideOngoing, setHideOngoing] = useState(true);
  const [hideUnwanted, setHideUnwanted] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState({ x: 0, y: 0 });
  const [viewAllPackage, setViewAllPackage] = useState<string | null>(null);
  const menuBtnRef = useRef<View>(null);

  const isUnwanted = useCallback((n: NotificationPayload): boolean => {
    const text =
      `${n.title ?? ""} ${n.text ?? ""} ${n.bigText ?? ""}`.toLowerCase();
    return /\d+\s+(mensajes?|messages?)\s+(nuevos?|new)/i.test(text);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  const handleTabChange = useCallback((next: Tab) => {
    setTab(next);
    setMenuOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    menuBtnRef.current?.measure((_fx, _fy, _w, _h, px, py) => {
      setMenuAnchor({ x: px, y: py + _h + 4 });
      setMenuOpen(true);
    });
  }, []);

  const handleClearHistory = useCallback(() => {
    onClearHistory();
    setMenuOpen(false);
  }, [onClearHistory]);

  const hasOngoing = activeNotifications.some((n) => n.ongoing);
  // Menu button is always visible — both tabs have menu actions
  const showMenuBtn = true;

  const data =
    tab === "active"
      ? (activeNotifications as NotificationPayload[]).filter(
          (n) => !hideOngoing || !n.ongoing,
        )
      : (historyNotifications as NotificationPayload[]).filter(
          (n) => !hideUnwanted || !isUnwanted(n),
        );

  const renderItem = useCallback(
    ({ item, index }: { item: NotificationPayload; index: number }) => {
      const itemKey = `${item.id}_${item.postTime}_${index}`;
      return (
        <NotificationCard
          notification={item}
          isExpanded={expandedId === itemKey}
          onToggle={() => handleToggle(itemKey)}
          onViewAll={() => setViewAllPackage(item.packageName)}
        />
      );
    },
    [expandedId, handleToggle],
  );

  return (
    <View style={styles.container}>
      <TabBar
        tab={tab}
        activeCount={activeNotifications.length}
        historyCount={historyNotifications.length}
        showMenuBtn={showMenuBtn}
        menuOpen={menuOpen}
        menuBtnRef={menuBtnRef}
        onTabChange={handleTabChange}
        onMenuPress={openMenu}
      />

      <ActionsMenu
        visible={menuOpen}
        tab={tab}
        anchor={menuAnchor}
        hideOngoing={hideOngoing}
        hideUnwanted={hideUnwanted}
        onClose={() => setMenuOpen(false)}
        onToggleHideOngoing={() => {
          setHideOngoing((v) => !v);
          setMenuOpen(false);
        }}
        onToggleHideUnwanted={() => {
          setHideUnwanted((v) => !v);
          setMenuOpen(false);
        }}
        onClearHistory={handleClearHistory}
      />

      <ViewAllModal
        packageName={viewAllPackage}
        allNotifications={historyNotifications}
        onClose={() => setViewAllPackage(null)}
      />

      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyState />}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        windowSize={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 12,
    paddingBottom: 24,
    flexGrow: 1,
  },
});
