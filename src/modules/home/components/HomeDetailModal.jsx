import React from "react";
import { View, Text, TouchableOpacity, Image, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeDetailModal({
  item,
  variant = "pet", // "report" | "pet"
  styles,
  colors,
  isDark,
  onClose,
  onAdopt,
}) {
  const isReport = variant === "report";
  const titleText = isReport ? item?.title : item?.name;
  const subtitlePrefix = isReport ? "Nombre: " : "Info: ";
  const subtitleValue = isReport ? item?.name : item?.info;
  const historyLabel = isReport
    ? "Antecedentes / Rescate:"
    : `Sobre ${item?.name}:`;
  const closeLabel = isReport ? "Entendido" : "Cerrar";

  return (
    <Modal
      visible={!!item}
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
                numberOfLines={1}
              >
                {titleText}
              </Text>
              <Text
                style={[
                  styles.modalHeaderSubtitle,
                  { color: isDark ? "#94a3b8" : colors.textMuted },
                ]}
              >
                {subtitlePrefix}
                <Text
                  style={{ color: colors.activePurple, fontWeight: "bold" }}
                >
                  {subtitleValue}
                </Text>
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

          <View style={styles.modalTopRow}>
            <View style={styles.modalInfoContainer}>
              <View style={styles.infoRow}>
                <Text
                  style={[
                    styles.infoLabel,
                    { color: isDark ? "#94a3b8" : colors.textMuted },
                  ]}
                >
                  Raza:
                </Text>
                <Text
                  style={[
                    styles.infoValue,
                    { color: isDark ? "#FFFFFF" : colors.textLight },
                  ]}
                >
                  {item?.breed}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text
                  style={[
                    styles.infoLabel,
                    { color: isDark ? "#94a3b8" : colors.textMuted },
                  ]}
                >
                  Edad:
                </Text>
                <Text
                  style={[
                    styles.infoValue,
                    { color: isDark ? "#FFFFFF" : colors.textLight },
                  ]}
                >
                  {item?.age}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text
                  style={[
                    styles.infoLabel,
                    { color: isDark ? "#94a3b8" : colors.textMuted },
                  ]}
                >
                  Sexo:
                </Text>
                <Text
                  style={[
                    styles.infoValue,
                    { color: isDark ? "#FFFFFF" : colors.textLight },
                  ]}
                >
                  {item?.gender}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text
                  style={[
                    styles.infoLabel,
                    { color: isDark ? "#94a3b8" : colors.textMuted },
                  ]}
                >
                  Estado:
                </Text>
                <Text
                  style={[styles.infoValue, { color: colors.activePurple }]}
                >
                  {item?.status}
                </Text>
              </View>
            </View>

            <Image
              source={{ uri: item?.image }}
              style={[styles.modalImage, { borderColor: colors.activePurple }]}
            />
          </View>

          <View
            style={[
              styles.healthContainer,
              {
                backgroundColor: isDark
                  ? "rgba(0,0,0,0.2)"
                  : "rgba(0,0,0,0.03)",
                borderColor: isDark ? "#334155" : colors.border,
              },
            ]}
          >
            <View style={styles.healthItem}>
              <Text
                style={[
                  styles.healthLabel,
                  { color: isDark ? "#94a3b8" : colors.textMuted },
                ]}
              >
                💉 Vacunas:
              </Text>
              <Text
                style={[
                  styles.healthText,
                  { color: isDark ? "#FFFFFF" : colors.textLight },
                ]}
              >
                {item?.vaccines}
              </Text>
            </View>

            <View style={styles.healthItem}>
              <Text
                style={[
                  styles.healthLabel,
                  { color: isDark ? "#94a3b8" : colors.textMuted },
                ]}
              >
                📋 Historial Médico:
              </Text>
              <Text
                style={[
                  styles.healthText,
                  { color: isDark ? "#FFFFFF" : colors.textLight },
                ]}
              >
                {item?.medicalHistory}
              </Text>
            </View>
          </View>

          <View style={styles.historyContainer}>
            <Text style={[styles.historyLabel, { color: colors.activePurple }]}>
              {historyLabel}
            </Text>
            <Text
              style={[
                styles.historyText,
                { color: isDark ? "#FFFFFF" : colors.textLight },
              ]}
            >
              {item?.history}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.modalAdoptButton,
              { backgroundColor: colors.activePurple },
            ]}
            activeOpacity={0.85}
            onPress={() => onAdopt(item)}
          >
            <Text style={styles.modalAdoptButtonText}>Adoptar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.modalActionButton,
              { borderColor: isDark ? "#334155" : colors.border },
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
              {closeLabel}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}