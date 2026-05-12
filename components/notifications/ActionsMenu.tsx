import React from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

type Tab = "active" | "history";

type ActionsMenuProps = {
  visible: boolean;
  tab: Tab;
  anchor: { x: number; y: number };
  hideOngoing: boolean;
  hideUnwanted: boolean;
  onClose: () => void;
  onToggleHideOngoing: () => void;
  onToggleHideUnwanted: () => void;
  onClearHistory: () => void;
};

export function ActionsMenu({
  visible,
  tab,
  anchor,
  hideOngoing,
  hideUnwanted,
  onClose,
  onToggleHideOngoing,
  onToggleHideUnwanted,
  onClearHistory,
}: ActionsMenuProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={[styles.panel, { top: anchor.y, right: 12 }]}>
              {tab === "active" ? (
                <TouchableOpacity
                  style={styles.item}
                  onPress={onToggleHideOngoing}
                  activeOpacity={0.7}
                >
                  <Text style={styles.itemText}>
                    {hideOngoing ? "Ver persistentes" : "Ocultar persistentes"}
                  </Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity
                    style={styles.item}
                    onPress={onToggleHideUnwanted}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.itemText}>
                      {hideUnwanted ? "Ver no deseados" : "Ocultar no deseados"}
                    </Text>
                  </TouchableOpacity>
                  <View style={styles.divider} />
                  <TouchableOpacity
                    style={styles.item}
                    onPress={onClearHistory}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.itemText, styles.itemDanger]}>
                      Limpiar historial
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  panel: {
    position: "absolute",
    backgroundColor: "#1E1E2E",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#2D3748",
    minWidth: 200,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  itemText: {
    color: "#E2E8F0",
    fontSize: 14,
  },
  itemDanger: {
    color: "#FC8181",
  },
  divider: {
    height: 1,
    backgroundColor: "#2D3748",
    marginHorizontal: 8,
  },
});
