import React from "react";
import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomePetCard({
  pet,
  esFavorito,
  styles,
  colors,
  isDark,
  onToggleFavorito,
  onVerDetalle,
}) {
  return (
    <View
      style={[
        styles.petCard,
        {
          backgroundColor: isDark ? "#1e293b" : colors.surface,
          borderColor: isDark ? "#334155" : colors.border,
        },
      ]}
    >
      <ImageBackground source={{ uri: pet.image }} style={styles.cardImage}>
        <View style={styles.petCardTopRow}>
          <View style={[styles.tag, { backgroundColor: pet.tag.color }]}>
            <Text style={styles.tagText}>{pet.tag.label}</Text>
          </View>

          <TouchableOpacity
            style={styles.favButton}
            activeOpacity={0.8}
            onPress={() => onToggleFavorito(pet)}
          >
            <Ionicons
              name={esFavorito ? "heart" : "heart-outline"}
              size={16}
              color={esFavorito ? "#ef4444" : "#ffffff"}
            />
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <View style={styles.cardContent}>
        <Text
          style={[
            styles.petName,
            { color: isDark ? "#FFFFFF" : colors.textLight },
          ]}
        >
          {pet.name}
        </Text>
        <Text
          style={[
            styles.petInfo,
            { color: isDark ? "#94a3b8" : colors.textMuted },
          ]}
        >
          {pet.info}
        </Text>
        <TouchableOpacity
          style={[styles.adoptButton, { backgroundColor: colors.activePurple }]}
          activeOpacity={0.85}
          onPress={() => onVerDetalle(pet)}
        >
          <Text style={styles.adoptButtonText}>Ver detalles</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}