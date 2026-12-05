import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../../../styles/Reportes.js";
import { categoriaDe, normalizar } from "../model/reportesModel";

export default function ReporteCaseCard({
  item,
  esAdmin,
  abierto,
  estadoColor,
  colors,
  onToggleExpandir,
  onCambiarEstado,
  onEliminar,
}) {
  const esDenuncia = categoriaDe(item) === "denuncia";
  const estadoNorm = normalizar(item.estado);
  const acento = esDenuncia ? colors.error : colors.info;
  const fotos = Array.isArray(item.fotos) ? item.fotos : [];

  return (
    <View
      style={[
        styles.caseCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.caseTopRow}>
        {fotos.length > 0 ? (
          <Image source={{ uri: fotos[0] }} style={styles.caseThumb} />
        ) : (
          <View
            style={[
              styles.caseThumb,
              styles.caseThumbEmpty,
              { backgroundColor: colors.background },
            ]}
          >
            <Ionicons
              name="paw-outline"
              size={30}
              color={colors.activePurple}
            />
          </View>
        )}

        <View style={styles.caseInfo}>
          <View style={styles.caseMetaRow}>
            <View
              style={[
                styles.casePill,
                {
                  backgroundColor: `${estadoColor}26`,
                  borderColor: `${estadoColor}66`,
                },
              ]}
            >
              <View
                style={[styles.casePillDot, { backgroundColor: estadoColor }]}
              />
              <Text style={[styles.casePillText, { color: estadoColor }]}>
                {item.estado || "Recibido"}
              </Text>
            </View>
            <Text style={[styles.dateText, { color: colors.textMuted }]}>
              {item.fecha}
            </Text>
          </View>

          <Text
            style={[styles.caseTitle, { color: colors.textLight }]}
            numberOfLines={2}
          >
            {item.animal}
            {item.tipoLabel ? ` · ${item.tipoLabel}` : ""}
          </Text>

          <View style={styles.caseLocationRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color={colors.activePurple}
            />
            <Text
              style={[styles.caseLocationText, { color: colors.textMuted }]}
              numberOfLines={1}
            >
              {item.zona}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.caseFooter, { borderTopColor: colors.border }]}>
        <View style={styles.caseFooterLeft}>
          <Ionicons
            name={esDenuncia ? "alert-circle" : "flag"}
            size={14}
            color={acento}
          />
          <Text style={[styles.caseFooterLabel, { color: acento }]}>
            {esDenuncia ? "Denuncia" : "Reporte"}
          </Text>
          {!!item.anonimo && (
            <View style={styles.anonBadge}>
              <Ionicons
                name="eye-off-outline"
                size={11}
                color={colors.textMuted}
              />
              <Text style={[styles.anonBadgeText, { color: colors.textMuted }]}>
                Anónimo
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.caseLink}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          onPress={() => onToggleExpandir(item.id)}
        >
          <Text style={[styles.caseLinkText, { color: colors.activePurple }]}>
            {abierto
              ? "Ocultar"
              : esAdmin
                ? "Ver detalles"
                : "Ver seguimiento"}
          </Text>
          <Ionicons
            name={abierto ? "chevron-up" : "chevron-forward"}
            size={14}
            color={colors.activePurple}
          />
        </TouchableOpacity>
      </View>

      {abierto && (
        <View style={[styles.caseExpanded, { borderTopColor: colors.border }]}>
          <Text style={[styles.descriptionLabel, { color: colors.textMuted }]}>
            Descripción
          </Text>
          <Text style={[styles.description, { color: colors.textLight }]}>
            {item.descripcion}
          </Text>

          {Array.isArray(item.detalles) && item.detalles.length > 0 && (
            <Text style={[styles.detailsText, { color: colors.textMuted }]}>
              {item.detalles.join(" · ")}
            </Text>
          )}

          {fotos.length > 1 && (
            <View style={styles.photoStrip}>
              {fotos.map((uri) => (
                <Image
                  key={uri}
                  source={{ uri }}
                  style={styles.photoStripItem}
                />
              ))}
            </View>
          )}

          {esAdmin ? (
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[
                  styles.attendButton,
                  { backgroundColor: colors.activePurple },
                ]}
                activeOpacity={0.85}
                onPress={() => onCambiarEstado(item)}
              >
                <Ionicons
                  name="clipboard-outline"
                  size={17}
                  color="#ffffff"
                />
                <Text style={[styles.attendButtonText, { color: "#ffffff" }]}>
                  Actualizar estado
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => onEliminar(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color={colors.error} />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.trackingBox}>
              <Ionicons
                name={
                  estadoNorm === "atendido"
                    ? "checkmark-circle-outline"
                    : "time-outline"
                }
                size={21}
                color={estadoColor}
              />
              <View style={{ flex: 1 }}>
                <Text style={[styles.trackingTitle, { color: estadoColor }]}>
                  Estado: {item.estado || "Recibido"}
                </Text>
                <Text style={[styles.trackingText, { color: colors.textMuted }]}>
                  {estadoNorm === "atendido"
                    ? "Este caso ha sido marcado como atendido."
                    : estadoNorm === "en atencion"
                      ? "Se están realizando acciones para atender este caso."
                      : estadoNorm === "en revision"
                        ? "La información de tu caso está siendo revisada."
                        : "Tu caso fue recibido y está pendiente de revisión."}
                </Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
}