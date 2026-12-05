import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FAVORITOS_COLORS } from "../model/favoritosModelo";

export default function FavoritePetDetailModal({
  pet,
  styles,
  colors,
  onClose,
  onToggleFavorite,
  onStartAdoption,
}) {
  return (
    <Modal
      visible={!!pet}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header flotante con botón atrás y corazón */}
          <View style={styles.floatingHeader}>
            <TouchableOpacity style={styles.iconCircleBtn} onPress={onClose}>
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconCircleBtn}
              onPress={() => pet && onToggleFavorite(pet.id)}
            >
              <Ionicons
                name={pet?.isFavorite ? "heart" : "heart-outline"}
                size={20}
                color={FAVORITOS_COLORS.heartIcon}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 35 }}
          >
            {/* Imagen de la mascota superior */}
            <View style={styles.heroImageContainer}>
              {pet?.image && (
                <Image source={{ uri: pet.image }} style={styles.heroImage} />
              )}
            </View>

            {/* Contenido flotante con los datos reales */}
            <View style={styles.detailsCardBody}>
              {/* Nombre y Ubicación */}
              <View style={styles.nameLocationRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.petProfileName}>{pet?.name}</Text>
                  <Text style={styles.petProfileLocation}>
                    📍 {pet?.location || "Popayán"}
                  </Text>
                </View>
                <View style={styles.statusBadgeModal}>
                  <Text style={styles.statusBadgeModalText}>
                    {pet?.status || "En Adopción"}
                  </Text>
                </View>
              </View>

              {/* Tarjetas de Estadísticas (Edad, Sexo, Raza) */}
              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={colors.activePurple}
                  />
                  <Text style={styles.statCardValue}>{pet?.age}</Text>
                  <Text style={styles.statCardLabel}>Edad</Text>
                </View>
                <View style={styles.statCard}>
                  <Ionicons
                    name="female-outline"
                    size={16}
                    color={colors.activePurple}
                  />
                  <Text style={styles.statCardValue}>{pet?.gender}</Text>
                  <Text style={styles.statCardLabel}>Sexo</Text>
                </View>
                <View style={styles.statCard}>
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={16}
                    color={colors.activePurple}
                  />
                  <Text style={styles.statCardValue} numberOfLines={1}>
                    {pet?.breed}
                  </Text>
                  <Text style={styles.statCardLabel}>Raza</Text>
                </View>
              </View>

              {/* Historial Médico y Vacunas */}
              <View style={styles.medicalBox}>
                <View style={styles.medicalItemRow}>
                  <Ionicons name="medical" size={16} color="#38bdf8" />
                  <Text style={styles.medicalItemTitle}>Vacunas:</Text>
                  <Text style={styles.medicalItemText}>{pet?.vaccines}</Text>
                </View>
                <View style={[styles.medicalItemRow, { marginTop: 10 }]}>
                  <Ionicons name="document-text" size={16} color="#34D399" />
                  <Text style={styles.medicalItemTitle}>Historial:</Text>
                  <Text style={styles.medicalItemText}>
                    {pet?.medicalHistory}
                  </Text>
                </View>
              </View>

              {/* Sección "Sobre [Nombre]" con la historia real */}
              <View style={styles.aboutSectionBox}>
                <Text style={styles.aboutHeaderTitle}>
                  Sobre{" "}
                  <Text style={{ color: colors.activePurple }}>{pet?.name}</Text>:
                </Text>
                <Text style={styles.aboutTextContent}>{pet?.history}</Text>
              </View>

              {/* Botón de Adopción Real */}
              <TouchableOpacity
                style={styles.adoptActionButton}
                activeOpacity={0.85}
                onPress={() => pet && onStartAdoption(pet)}
              >
                <Text style={styles.adoptActionButtonText}>Adoptar</Text>
                <Ionicons name="paw" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}