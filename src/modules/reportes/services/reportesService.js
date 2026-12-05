// src/modules/reportes/services/reportesService.js

import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY } from "../model/reportesModel";

export const reportesService = {
  async obtenerReportes() {
    const datos = await AsyncStorage.getItem(STORAGE_KEY);
    if (datos === null) return [];
    const registros = JSON.parse(datos);
    return Array.isArray(registros) ? registros : [];
  },

  async guardarReportes(nuevosReportes) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nuevosReportes));
    return true;
  },
};