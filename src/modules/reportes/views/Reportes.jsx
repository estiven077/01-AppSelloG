// src/modules/reportes/views/Reportes.jsx

import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Navbar from "../../../../components/Navbar";
import { styles } from "../../../../styles/Reportes.js";
import { CATEGORIAS_FILTRO, ESTADOS } from "../model/reportesModel";
import { useReportes } from "../hooks/useReportes";
import ReporteCaseCard from "../components/ReporteCaseCard";
import ReportesModals from "../components/ReportesModals";

export default function ReportesScreen() {
  const {
    theme,
    colors,
    esAdmin,
    busqueda,
    setBusqueda,
    filtro,
    setFiltro,
    filtroCategoria,
    setFiltroCategoria,
    mostrarFiltros,
    setMostrarFiltros,
    modalMode,
    setModalMode,
    expandidoId,
    setExpandidoId,
    mostrarModalInvitado,
    setMostrarModalInvitado,
    verificarInvitado,
    agregarRegistro,
    seleccionarEstado,
    confirmarEliminar,
    totalDenuncias,
    totalReportesSolo,
    totalAtendidos,
    reportesFiltrados,
    hayFiltros,
    limpiarFiltros,
    getColorEstado,
    irALoginInvitado,
  } = useReportes();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />
      <Navbar unreadNotifications={0} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={[styles.sectionBadge, { color: colors.activePurple }]}>
            {esAdmin ? "PANEL DE GESTIÓN" : "SEGUIMIENTO COMUNITARIO"}
          </Text>
          <Text style={[styles.headerTitle, { color: colors.textLight }]}>
            {esAdmin ? "Reportes y Denuncias" : "Mis reportes y denuncias"}
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            {esAdmin
              ? "Gestiona las denuncias y reportes recibidos, revisa los casos y actualiza su estado."
              : "Ayúdanos a proteger a los animales. Aquí puedes informar sobre situaciones de riesgo, abandono, maltrato o animales que necesiten ayuda."}
          </Text>

          <TouchableOpacity
            style={[
              styles.ctaPrimary,
              { backgroundColor: colors.activePurple },
            ]}
            activeOpacity={0.85}
            onPress={() => setModalMode("denuncia")}
          >
            <Ionicons name="add-circle" size={21} color="#ffffff" />
            <Text style={[styles.ctaPrimaryText, { color: "#ffffff" }]}>
              Realizar una denuncia
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.ctaSecondary,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            activeOpacity={0.85}
            onPress={() => setModalMode("reporte")}
          >
            <Ionicons
              name="flag-outline"
              size={20}
              color={colors.activePurple}
            />
            <Text style={[styles.ctaSecondaryText, { color: colors.textLight }]}>
              Realizar un reporte
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.statsRow,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.statItem}>
            <Ionicons
              name="alert-circle-outline"
              size={22}
              color={colors.error}
            />
            <Text style={[styles.statNumber, { color: colors.textLight }]}>
              {totalDenuncias}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Denuncias
            </Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="flag-outline" size={22} color={colors.info} />
            <Text style={[styles.statNumber, { color: colors.textLight }]}>
              {totalReportesSolo}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Reportes
            </Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={22}
              color={colors.success}
            />
            <Text style={[styles.statNumber, { color: colors.textLight }]}>
              {totalAtendidos}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Atendidos
            </Text>
          </View>
        </View>

        <View style={styles.busWrapper}>
          <View style={styles.busRow}>
            <View
              style={[
                styles.busPill,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Ionicons name="search" size={22} color={colors.textLight} />
              <TextInput
                style={[styles.busInput, { color: colors.textLight }]}
                placeholder="Ej: perro, Popayán, abandono..."
                placeholderTextColor={colors.textMuted}
                value={busqueda}
                onChangeText={setBusqueda}
                returnKeyType="search"
              />
              {!!busqueda && (
                <TouchableOpacity onPress={() => setBusqueda("")}>
                  <Ionicons
                    name="close-circle"
                    size={18}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={[
                styles.busFilterBtn,
                { backgroundColor: colors.activePurple },
              ]}
              activeOpacity={0.85}
              onPress={() => setMostrarFiltros((v) => !v)}
            >
              <Ionicons
                name={mostrarFiltros ? "close" : "options-outline"}
                size={22}
                color="#ffffff"
              />
              {filtro !== "Todos" && !mostrarFiltros && (
                <View style={styles.busFilterDot} />
              )}
            </TouchableOpacity>
          </View>

          {mostrarFiltros && (
            <View
              style={[
                styles.busPanel,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.busPanelHeader}>
                <Text
                  style={[styles.busPanelTitle, { color: colors.textLight }]}
                >
                  Filtrar por estado
                </Text>
                {hayFiltros && (
                  <TouchableOpacity
                    onPress={limpiarFiltros}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Text
                      style={[styles.busClear, { color: colors.activePurple }]}
                    >
                      Limpiar filtros
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.busWrap}>
                {["Todos", ...ESTADOS].map((opcion) => {
                  const activo = filtro === opcion;
                  return (
                    <TouchableOpacity
                      key={opcion}
                      activeOpacity={0.85}
                      style={[
                        styles.busChipEstado,
                        {
                          backgroundColor: activo
                            ? colors.activePurple
                            : colors.background,
                          borderColor: activo
                            ? colors.activePurple
                            : colors.border,
                        },
                      ]}
                      onPress={() => setFiltro(opcion)}
                    >
                      <Text
                        style={[
                          styles.busChipText,
                          { color: activo ? "#ffffff" : colors.textMuted },
                        ]}
                      >
                        {opcion}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          <Text
            style={[styles.busCategoriesTitle, { color: colors.textLight }]}
          >
            Categorías
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.busChipsRow}
        >
          {CATEGORIAS_FILTRO.map((op) => {
            const activo = filtroCategoria === op.value;
            return (
              <TouchableOpacity
                key={op.value}
                activeOpacity={0.85}
                style={[
                  styles.busChip,
                  {
                    backgroundColor: activo
                      ? colors.activePurple
                      : colors.surface,
                    borderColor: activo ? colors.activePurple : colors.border,
                  },
                ]}
                onPress={() => setFiltroCategoria(op.value)}
              >
                <Ionicons
                  name={op.icon}
                  size={20}
                  color={activo ? "#ffffff" : colors.activePurple}
                />
                <Text
                  style={[
                    styles.busChipText,
                    { color: activo ? "#ffffff" : colors.textLight },
                  ]}
                >
                  {op.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Text
                style={[styles.sectionBadge, { color: colors.activePurple }]}
              >
                {esAdmin ? "TODOS LOS CASOS" : "TUS REGISTROS"}
              </Text>
              <Text style={[styles.sectionTitle, { color: colors.textLight }]}>
                Casos recientes
              </Text>
            </View>
            <Text style={[styles.resultCount, { color: colors.textMuted }]}>
              {reportesFiltrados.length}
            </Text>
          </View>

          {reportesFiltrados.length === 0 ? (
            <View
              style={[
                styles.emptyContainer,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Ionicons
                name="document-text-outline"
                size={42}
                color={colors.textMuted}
              />
              <Text style={[styles.emptyTitle, { color: colors.textLight }]}>
                No hay registros
              </Text>
              <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                {busqueda
                  ? `No encontramos resultados para "${busqueda}".`
                  : "Todavía no hay casos que coincidan con estos filtros."}
              </Text>
            </View>
          ) : (
            reportesFiltrados.map((r) => (
              <ReporteCaseCard
                key={r.id}
                item={r}
                esAdmin={esAdmin}
                abierto={expandidoId === r.id}
                estadoColor={getColorEstado(r.estado)}
                colors={colors}
                onToggleExpandir={(id) =>
                  setExpandidoId((actual) => (actual === id ? null : id))
                }
                onCambiarEstado={seleccionarEstado}
                onEliminar={confirmarEliminar}
              />
            ))
          )}
        </View>

        <View
          style={[
            styles.helpCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.helpIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={25}
              color={colors.activePurple}
            />
          </View>
          <View style={styles.helpContent}>
            <Text style={[styles.helpTitle, { color: colors.textLight }]}>
              Tu reporte puede ayudar a salvar una vida
            </Text>
            <Text style={[styles.helpText, { color: colors.textMuted }]}>
              Registra informacion clara para facilitar el seguimiento de cada
              caso.
            </Text>
          </View>
        </View>
      </ScrollView>

      <ReportesModals
        modalMode={modalMode}
        onCloseFormModal={() => setModalMode(null)}
        onSubmitRegistro={agregarRegistro}
        onVerificarInvitado={verificarInvitado}
        mostrarModalInvitado={mostrarModalInvitado}
        onCloseInvitadoModal={() => setMostrarModalInvitado(false)}
        onIrALogin={irALoginInvitado}
        colors={colors}
      />
    </SafeAreaView>
  );
}