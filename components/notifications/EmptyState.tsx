import React from "react";
import { StyleSheet, Text, View } from "react-native";

/**
 * Placeholder shown when the notification list is empty.
 */
export function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔔</Text>
      <Text style={styles.title}>Sin notificaciones</Text>
      <Text style={styles.subtitle}>
        Las notificaciones del sistema aparecerán aquí en tiempo real.
      </Text>
      <Text style={styles.hint}>
        Prueba a recibir una notificación en tu dispositivo desde cualquier otra
        aplicación.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 48,
    gap: 12,
  },
  icon: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    color: "#A0AEC0",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#4A5568",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  hint: {
    color: "#2D3748",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 4,
    fontStyle: "italic",
  },
});
