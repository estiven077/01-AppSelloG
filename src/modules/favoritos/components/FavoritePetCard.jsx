import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FAVORITOS_COLORS } from "../model/favoritosModelo";

export default function FavoritePetCard({
  item,
  styles,
  colors,
  isDark,
  onPressCard,
  onToggleFavorite,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPressCard(item)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.cardImage} />

        <View style={styles.tagBadge}>
          <Text style={styles.tagBadgeText}>
            {item.type ? item.type.toUpperCase() : "PERROS"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => onToggleFavorite(item.id)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={item.isFavorite ? "heart" : "heart-outline"}
            size={16}
            color={FAVORITOS_COLORS.heartIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.petName} numberOfLines={1}>
            {item.name}
          </Text>
          {item.vaccines && (
            <View style={styles.statusChip}>
              <Text style={styles.statusChipText} numberOfLines={1}>
                Vacunada
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.petBreed} numberOfLines={1}>
          {item.breed}
        </Text>

        <View style={styles.detailsRow}>
          <Ionicons
            name="location-outline"
            size={12}
            color={isDark ? "#94a3b8" : colors.textMuted}
          />
          <Text style={styles.detailText} numberOfLines={1}>
            {item.age} • {item.location}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.adoptButton}
          activeOpacity={0.85}
          onPress={() => onPressCard(item)}
        >
          <Text style={styles.adoptButtonText}>Ver</Text>
          <Ionicons name="eye-outline" size={14} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}