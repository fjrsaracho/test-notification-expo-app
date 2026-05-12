import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type PermissionRequestProps = {
  onOpenSettings: () => void;
};

export function PermissionRequest({ onOpenSettings }: PermissionRequestProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔒</Text>

      <Text style={styles.title}>Acceso a notificaciones requerido</Text>

      <Text style={styles.description}>
        Para capturar y mostrar las notificaciones del sistema Android, esta
        aplicación necesita el permiso de{" "}
        <Text style={styles.emphasis}>Acceso a notificaciones</Text>{" "}
        (Notification Listener Access).
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>¿Qué se puede ver?</Text>
        <Text style={styles.infoText}>
          • Título y contenido de las notificaciones
        </Text>
        <Text style={styles.infoText}>• Aplicación que las genera</Text>
        <Text style={styles.infoText}>• Hora de recepción</Text>
        <Text style={styles.infoText}>
          • Metadatos del sistema (grupo, persistencia…)
        </Text>
      </View>

      <Text style={styles.note}>
        Esta demo no almacena ni transmite ningún dato fuera del dispositivo.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onOpenSettings}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Abrir ajustes del sistema</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        Activa el permiso para{" "}
        <Text style={styles.emphasis}>test-notification-expo-app</Text> y vuelve
        a la aplicación.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    gap: 16,
    backgroundColor: "#0D0D1A",
  },
  icon: {
    fontSize: 60,
    marginBottom: 4,
  },
  title: {
    color: "#E2E8F0",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    color: "#A0AEC0",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  emphasis: {
    color: "#63B3ED",
    fontWeight: "600",
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#1E1E2E",
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  infoTitle: {
    color: "#E2E8F0",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 4,
  },
  infoText: {
    color: "#718096",
    fontSize: 13,
    lineHeight: 20,
  },
  note: {
    color: "#4A5568",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    fontStyle: "italic",
  },
  button: {
    backgroundColor: "#3182CE",
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 14,
    width: "100%",
    alignItems: "center",
    shadowColor: "#3182CE",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  hint: {
    color: "#4A5568",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
});
