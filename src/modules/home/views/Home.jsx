// src/modules/home/views/Home.jsx

import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../context/ThemeContext";

// Importa tu componente Navbar reutilizable
import Navbar from "../../../../components/Navbar";

// Importa los estilos desde tu archivo externo
import { styles } from "../../../../styles/Home";

import { REPORTS } from "../model/homeModel";
import { useHome } from "../hooks/useHome";
import HomePetCard from "../components/HomePetCard";
import HomeSosModal from "../components/HomeSosModal";
import HomeDetailModal from "../components/HomeDetailModal";

export default function Home() {
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  const {
    adoptadosCount,
    denunciasCount,
    voluntariosCount,
    reporteSeleccionado,
    setReporteSeleccionado,
    mascotaSeleccionada,
    setMascotaSeleccionada,
    sosModalVisible,
    setSosModalVisible,
    favoritos,
    busqueda,
    setBusqueda,
    reportsScrollViewRef,
    petsScrollViewRef,
    mascotasFiltradas,
    toggleFavorito,
    verDetalleReporte,
    verDetalleMascota,
    irAFormularioAdopcion,
    irAAdopcion,
    handleWhatsAppSos,
    handleCallSos,
  } = useHome();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
        translucent={false}
      />

      {/* NAVBAR REUTILIZABLE */}
      <Navbar unreadNotifications={2} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* HERO SECTION */}
        <ImageBackground
          source={require("../../../../assets/fondo.jpg")}
          style={styles.heroBackground}
        >
          <View
            style={[
              styles.heroOverlay,
              {
                backgroundColor: isDark
                  ? "rgba(15, 13, 21, 0.85)"
                  : "rgba(255, 255, 255, 0.68)",
              },
            ]}
          >
            <Text style={[styles.heroTitle, { color: colors.textLight }]}>
              La lucha contra el{"\n"}
              <Text style={{ color: colors.activePurple }}>
                maltrato animal{"\n"}
              </Text>
              nunca termina
            </Text>
            <Text style={[styles.heroSubtitle, { color: colors.textMuted }]}>
              Anímate a denunciar, adoptar y proteger a los que no tienen voz.
            </Text>
            <TouchableOpacity
              style={[
                styles.primaryButton,
                { backgroundColor: colors.activePurple },
              ]}
              activeOpacity={0.85}
              onPress={irAAdopcion}
            >
              <Text style={styles.primaryButtonText}>Adoptar ahora</Text>
            </TouchableOpacity>

            <View style={[styles.statsRow, { borderTopColor: colors.border }]}>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.activePurple }]}>
                  {adoptadosCount}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                  Adoptados
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.activePurple }]}>
                  {denunciasCount}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                  Denuncias atendidas
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: colors.activePurple }]}>
                  {voluntariosCount}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                  Voluntarios activos
                </Text>
              </View>
            </View>
          </View>
        </ImageBackground>

        {/* CONTENEDOR DESDE EL SOS HACIA ABAJO */}
        <View
          style={{
            backgroundColor: isDark ? "#04070d" : colors.background,
            flex: 1,
          }}
        >
          {/* LÍNEA DE REACCIÓN INMEDIATA - SOS */}
          <View style={styles.sosContainer}>
            <View style={styles.sosLeftContent}>
              <View style={styles.sosIconBox}>
                <Ionicons
                  name="alert-circle-outline"
                  size={20}
                  color="#ef4444"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sosBadgeTitle}>
                  LÍNEA DE REACCIÓN INMEDIATA
                </Text>
                <Text
                  style={[
                    styles.sosSubtitleText,
                    { color: isDark ? "#FFFFFF" : colors.textLight },
                  ]}
                >
                  ¿Presenciaste un caso grave hoy?
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.sosButton}
              activeOpacity={0.85}
              onPress={() => setSosModalVisible(true)}
            >
              <Text style={styles.sosButtonText}>SOS Ahora</Text>
            </TouchableOpacity>
          </View>

          {/* SECCIÓN: REPORTES RECIENTES */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionBadge, { color: colors.accent }]}>
              VIGILANCIA COMUNITARIA
            </Text>
            <Text
              style={[
                styles.sectionTitle,
                { color: isDark ? "#FFFFFF" : colors.textLight },
              ]}
            >
              Reportes Recientes
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                { color: isDark ? "#94a3b8" : colors.textMuted },
              ]}
            >
              Mantente al tanto de las incidencias reportadas en tu comunidad.
            </Text>

            <ScrollView
              ref={reportsScrollViewRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.cardsScroll}
            >
              {REPORTS.map((report) => (
                <View
                  key={report.id}
                  style={[
                    styles.card,
                    {
                      backgroundColor: isDark ? "#1e293b" : colors.surface,
                      borderColor: isDark ? "#334155" : colors.border,
                    },
                  ]}
                >
                  <ImageBackground
                    source={{ uri: report.image }}
                    style={styles.cardImage}
                  >
                    <View style={styles.tagGroup}>
                      {report.tags.map((tag) => (
                        <View
                          key={tag.label}
                          style={[styles.tag, { backgroundColor: tag.color }]}
                        >
                          <Text style={styles.tagText}>{tag.label}</Text>
                        </View>
                      ))}
                    </View>
                  </ImageBackground>
                  <View style={styles.cardContent}>
                    <Text
                      style={[
                        styles.cardTitle,
                        { color: isDark ? "#FFFFFF" : colors.textLight },
                      ]}
                    >
                      {report.title}
                    </Text>
                    <Text
                      style={[
                        styles.cardDetail,
                        { color: isDark ? "#94a3b8" : colors.textMuted },
                      ]}
                    >
                      📍 {report.location}
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.cardButton,
                        { backgroundColor: colors.activePurple },
                      ]}
                      activeOpacity={0.85}
                      onPress={() => verDetalleReporte(report)}
                    >
                      <Text style={styles.cardButtonText}>Ver detalles →</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* SECCIÓN: MASCOTAS EN ADOPCIÓN */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionBadge, { color: colors.accent }]}>
              EN BUSCA DE HOGAR
            </Text>
            <Text
              style={[
                styles.sectionTitle,
                { color: isDark ? "#FFFFFF" : colors.textLight },
              ]}
            >
              Mascotas en adopción
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                { color: isDark ? "#94a3b8" : colors.textMuted },
              ]}
            >
              Estos peludos esperan encontrar una familia que los ame.
            </Text>

            <View
              style={[
                styles.searchWrap,
                {
                  backgroundColor: isDark ? "#1e293b" : colors.surface,
                  borderColor: isDark ? "#334155" : colors.border,
                },
              ]}
            >
              <Ionicons
                name="search"
                size={16}
                color={isDark ? "#94a3b8" : colors.textMuted}
              />
              <TextInput
                style={[
                  styles.searchInput,
                  { color: isDark ? "#FFFFFF" : colors.textLight },
                ]}
                placeholder="Buscar por nombre..."
                placeholderTextColor={isDark ? "#94a3b8" : colors.textMuted}
                value={busqueda}
                onChangeText={setBusqueda}
              />
            </View>

            {mascotasFiltradas.length === 0 ? (
              <Text
                style={[
                  styles.emptyText,
                  { color: isDark ? "#94a3b8" : colors.textMuted },
                ]}
              >
                No encontramos mascotas con ese nombre.
              </Text>
            ) : (
              <ScrollView
                ref={petsScrollViewRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.cardsScroll}
              >
                {mascotasFiltradas.map((pet) => (
                  <HomePetCard
                    key={pet.id}
                    pet={pet}
                    esFavorito={!!favoritos[pet.id]}
                    styles={styles}
                    colors={colors}
                    isDark={isDark}
                    onToggleFavorito={toggleFavorito}
                    onVerDetalle={verDetalleMascota}
                  />
                ))}
              </ScrollView>
            )}

            <TouchableOpacity
              style={[
                styles.seeMorePetsButton,
                { backgroundColor: colors.activePurple },
              ]}
              activeOpacity={0.85}
              onPress={irAAdopcion}
            >
              <Text style={styles.seeMorePetsButtonText}>Ver más mascotas</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* MODAL ESTILIZADO DE ACCIÓN SOS */}
      <HomeSosModal
        visible={sosModalVisible}
        styles={styles}
        colors={colors}
        isDark={isDark}
        onClose={() => setSosModalVisible(false)}
        onWhatsApp={handleWhatsAppSos}
        onCall={handleCallSos}
      />

      {/* MODAL DE DETALLES DEL REPORTE */}
      <HomeDetailModal
        item={reporteSeleccionado}
        variant="report"
        styles={styles}
        colors={colors}
        isDark={isDark}
        onClose={() => setReporteSeleccionado(null)}
        onAdopt={irAFormularioAdopcion}
      />

      {/* MODAL DE DETALLES DE LA MASCOTA */}
      <HomeDetailModal
        item={mascotaSeleccionada}
        variant="pet"
        styles={styles}
        colors={colors}
        isDark={isDark}
        onClose={() => setMascotaSeleccionada(null)}
        onAdopt={irAFormularioAdopcion}
      />
    </SafeAreaView>
  );
}