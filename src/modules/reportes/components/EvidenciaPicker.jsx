import React from "react";
import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { styles } from "../../../../styles/Reportes.js";
import { MIN_FOTOS, MAX_FOTOS } from "../model/reportesModel";

export default function EvidenciaPicker({ fotos, onChange, error, colors }) {
  const quitar = (uri) => onChange(fotos.filter((f) => f !== uri));

  const desdeGaleria = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Permite el acceso a tus fotos para adjuntar evidencia."
      );
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: MAX_FOTOS - fotos.length,
      quality: 0.7,
    });
    if (!res.canceled) {
      onChange([...fotos, ...res.assets.map((a) => a.uri)].slice(0, MAX_FOTOS));
    }
  };

  const desdeCamara = async () => {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert(
        "Permiso necesario",
        "Permite el acceso a la cámara para tomar la foto."
      );
      return;
    }
    const res = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 0.7,
    });
    if (!res.canceled) {
      onChange([...fotos, res.assets[0].uri].slice(0, MAX_FOTOS));
    }
  };

  const agregar = () => {
    if (fotos.length >= MAX_FOTOS) {
      Alert.alert(
        "Límite alcanzado",
        `Puedes adjuntar máximo ${MAX_FOTOS} fotos.`
      );
      return;
    }
    Alert.alert("Agregar evidencia", "¿Cómo quieres añadir la foto?", [
      { text: "Tomar foto", onPress: desdeCamara },
      { text: "Elegir de la galería", onPress: desdeGaleria },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  const completo = fotos.length >= MIN_FOTOS;

  return (
    <View style={styles.group}>
      <View
        style={[
          styles.evidenceBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
          !!error && styles.evidenceBoxError,
        ]}
      >
        <View style={styles.evidenceHeader}>
          <View style={styles.evidenceTitleRow}>
            <Ionicons name="camera-outline" size={20} color={colors.success} />
            <Text style={[styles.evidenceTitle, { color: colors.textLight }]}>
              Evidencia visual *
            </Text>
          </View>
          <Text
            style={[
              styles.evidenceCount,
              { color: colors.textMuted },
              completo && { color: colors.success },
            ]}
          >
            {fotos.length} de {MAX_FOTOS} fotos
          </Text>
        </View>
        <Text style={[styles.evidenceHint, { color: colors.textMuted }]}>
          Mínimo {MIN_FOTOS} fotos, máximo {MAX_FOTOS}.
        </Text>

        <View style={styles.evidenceRow}>
          {fotos.map((uri) => (
            <View key={uri} style={styles.evidenceThumbWrap}>
              <Image source={{ uri }} style={styles.evidenceThumb} />
              <TouchableOpacity
                style={styles.evidenceRemove}
                onPress={() => quitar(uri)}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Ionicons name="close" size={13} color="#ffffff" />
              </TouchableOpacity>
            </View>
          ))}

          {fotos.length < MAX_FOTOS && (
            <TouchableOpacity
              style={[
                styles.evidenceAdd,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                },
              ]}
              activeOpacity={0.8}
              onPress={agregar}
            >
              <Ionicons
                name="camera-outline"
                size={22}
                color={colors.textMuted}
              />
              <Text
                style={[styles.evidenceAddText, { color: colors.textMuted }]}
              >
                Agregar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}