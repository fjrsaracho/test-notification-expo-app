import React, { useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

import type { ILocalNotificationService } from "../../services/interfaces/ILocalNotificationService";
import type { IMessageGenerator } from "../../services/interfaces/IMessageGenerator";

type EmitNotificationButtonProps = {
  notificationService: ILocalNotificationService;
  messageGenerator: IMessageGenerator;
};

export function EmitNotificationButton({
  notificationService,
  messageGenerator,
}: EmitNotificationButtonProps) {
  const [sending, setSending] = useState(false);

  const handlePress = async () => {
    setSending(true);
    try {
      const { title, body } = messageGenerator.generate();
      await notificationService.send(title, body);
    } finally {
      setSending(false);
    }
  };

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handlePress}
      activeOpacity={0.8}
      disabled={sending}
    >
      {sending ? (
        <ActivityIndicator size="small" color="#0D0D1A" />
      ) : (
        <Text style={styles.text}>💬 Emitir notificación de ejemplo</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    margin: 16,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#48BB78",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#0D0D1A",
    fontSize: 15,
    fontWeight: "700",
  },
});
