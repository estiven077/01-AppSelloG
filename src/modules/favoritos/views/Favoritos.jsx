// src/modules/favoritos/views/Favoritos.jsx

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  TextInput,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../context/ThemeContext";

// Importa tu Navbar reutilizable
import Navbar from "../../../../components/Navbar";

// Importa la función de estilos externos (sin mover styles/Favoritos.js)
import { createStyles } from "../../../../styles/Favoritos";

import { CATEGORIES, FAVORITOS_COLORS } from "../model/favoritosModelo";
import { useFavoritos } from "../hooks/useFavoritos";
import FavoritePetCard from "../components/FavoritePetCard";
import FavoritePetDetailModal from "../components/FavoritePetDetailModal";

export default function FavoritosScreen() {
  const { theme, colors } = useTheme();

  // Generamos los estilos dinámicos pasándole los colores y el tema actual
  const styles = createStyles(colors, theme);
  const isDark = theme === "dark";

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    favorites,
    detalleMascotaModal,
    setDetalleMascotaModal,
    toggleFavorite,
    filteredFavorites,
    handleIniciarAdopcion,
    totalFavoritesCount,
  } = useFavoritos();

  const renderPetCard = ({ item }) => (
    <FavoritePetCard
      item={item}
      styles={styles}
      colors={colors}
      isDark={isDark}
      onPressCard={(pet) => setDetalleMascotaModal(pet)}
      onToggleFavorite={toggleFavorite}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
        translucent={false}
      />

      {/* NAVBAR REUTILIZABLE */}
      <Navbar unreadNotifications={2} />

      {/* HEADER */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionBadge}>TUS MASCOTAS FAVORITAS</Text>
          <Text style={styles.headerTitle}>Guardados & Adopción</Text>
        </View>

        <View style={styles.favCountBadge}>
          <Ionicons name="heart" size={14} color={FAVORITOS_COLORS.heartIcon} />
          <Text style={styles.favCountText}>{totalFavoritesCount}</Text>
        </View>
      </View>

      {/* BÚSQUEDA */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={18}
          color={isDark ? "#94a3b8" : colors.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar mascota, raza o ciudad..."
          placeholderTextColor={isDark ? "#94a3b8" : colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons
              name="close-circle"
              size={18}
              color={isDark ? "#94a3b8" : colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* CATEGORÍAS */}
      <View style={styles.categoriesContainer}>
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                isSelected && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
              {cat === "Todos" && (
                <View
                  style={[
                    styles.chipCounter,
                    isSelected && styles.chipCounterActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipCounterText,
                      isSelected && styles.chipCounterTextActive,
                    ]}
                  >
                    {favorites.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* LISTA DE FAVORITOS */}
      <View style={styles.contentArea}>
        {filteredFavorites.length > 0 ? (
          <FlatList
            data={filteredFavorites}
            keyExtractor={(item) => item.id}
            renderItem={renderPetCard}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="paw-outline"
              size={54}
              color={isDark ? "#94a3b8" : colors.textMuted}
            />
            <Text style={styles.emptyTitle}>No tienes mascotas guardadas</Text>
            <Text style={styles.emptyDescription}>
              Agrega tus mascotas favoritas haciendo clic en el corazón desde la
              sección de adopción.
            </Text>
          </View>
        )}
      </View>

      {/* MODAL CON INFORMACIÓN REAL DETALLADA */}
      <FavoritePetDetailModal
        pet={detalleMascotaModal}
        styles={styles}
        colors={colors}
        onClose={() => setDetalleMascotaModal(null)}
        onToggleFavorite={toggleFavorite}
        onStartAdoption={handleIniciarAdopcion}
      />
    </SafeAreaView>
  );
}