// src/modules/home/services/homeService.js

import { Alert, Linking } from "react-native";
import { SOS_CONTACT } from "../model/homeModel";

export const homeService = {
  async openWhatsAppSos() {
    const url = `whatsapp://send?phone=${SOS_CONTACT.phoneNumber}&text=${encodeURIComponent(
      SOS_CONTACT.whatsappMessage
    )}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "WhatsApp no está instalado en este dispositivo.");
      }
    } catch (err) {
      console.error("Error al abrir WhatsApp", err);
    }
  },

  async openCallSos() {
    try {
      await Linking.openURL(SOS_CONTACT.callUrl);
    } catch (err) {
      console.error("Error al realizar la llamada", err);
    }
  },

  // Futuro puente con Laravel para métricas y listados en Home
  async getHomeData() {
    return {
      stats: {
        adoptados: 0,
        denuncias: 0,
        voluntarios: 0,
      },
    };
  },
};