import React from "react";
import { View, Text, TouchableOpacity, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeSosModal({
  visible,
  styles,
  colors,
  isDark,
  onClose,
  onWhatsApp,
  onCall,
}) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: isDark ? "#0F172A" : colors.surface,
              borderColor: isDark ? "#334155" : colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.modalHeader,
              { borderBottomColor: isDark ? "#334155" : colors.border },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.modalHeaderTitle,
                  { color: isDark ? "#FFFFFF" : colors.textLight },
                ]}
              >
                🚨 Alerta SOS Inmediata
              </Text>
              <Text
                style={[
                  styles.modalHeaderSubtitle,
                  { color: isDark ? "#94a3b8" : colors.textMuted },
                ]}
              >
                Selecciona cómo deseas comunicarte con el equipo de rescate en
                Popayán:
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={[
                styles.closeButton,
                {
                  backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(0, 0, 0, 0.05)",
                },
              ]}
            >
              <Ionicons
                name="close"
                size={20}
                color={isDark ? "#FFFFFF" : colors.textLight}
              />
            </TouchableOpacity>
          </View>

          <View style={{ gap: 10, marginVertical: 10 }}>
            <TouchableOpacity
              style={[styles.modalAdoptButton, { backgroundColor: "#25D366" }]}
              activeOpacity={0.85}
              onPress={onWhatsApp}
            >
              <Text style={styles.modalAdoptButtonText}>
                💬 Escribir por WhatsApp
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalAdoptButton, { backgroundColor: "#ef4444" }]}
              activeOpacity={0.85}
              onPress={onCall}
            >
              <Text style={styles.modalAdoptButtonText}>📞 Llamar ahora</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.modalActionButton,
              {
                borderColor: isDark ? "#334155" : colors.border,
                marginTop: 4,
              },
            ]}
            activeOpacity={0.85}
            onPress={onClose}
          >
            <Text
              style={[
                styles.modalActionButtonText,
                { color: isDark ? "#94a3b8" : colors.textMuted },
              ]}
            >
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}