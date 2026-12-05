// src/modules/home/hooks/useHome.js

import { useState, useRef } from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { PETS } from "../model/homeModel";
import { homeService } from "../services/homeService";

export function useHome() {
  const router = useRouter();

  const [adoptadosCount, setAdoptadosCount] = useState(0);
  const [denunciasCount, setDenunciasCount] = useState(0);
  const [voluntariosCount, setVoluntariosCount] = useState(0);
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);
  const [mascotaSeleccionada, setMascotaSeleccionada] = useState(null);
  const [sosModalVisible, setSosModalVisible] = useState(false);
  const [favoritos, setFavoritos] = useState({});
  const [busqueda, setBusqueda] = useState("");

  const reportsScrollViewRef = useRef(null);
  const petsScrollViewRef = useRef(null);

  const mascotasFiltradas = PETS.filter((pet) =>
    pet.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  function toggleFavorito(pet) {
    const isFav = !favoritos[pet.id];
    setFavoritos((prev) => ({ ...prev, [pet.id]: isFav }));

    if (isFav) {
      router.push({
        pathname: "/(tabs)/Favoritos",
        params: {
          newPet: JSON.stringify(pet),
          t: Date.now().toString(),
        },
      });
    }
  }

  function verDetalleReporte(report) {
    setReporteSeleccionado(report);
  }

  function verDetalleMascota(pet) {
    setMascotaSeleccionada(pet);
  }

  function irAFormularioAdopcion(item) {
    setReporteSeleccionado(null);
    setMascotaSeleccionada(null);
    Alert.alert(
      "Formulario de Adopción",
      `Iniciando formulario para ${item?.name || "esta mascota"}.`
    );
  }

  function irAAdopcion() {
    router.push("/(tabs)/Adopcion");
  }

  async function handleWhatsAppSos() {
    setSosModalVisible(false);
    await homeService.openWhatsAppSos();
  }

  async function handleCallSos() {
    setSosModalVisible(false);
    await homeService.openCallSos();
  }

  return {
    adoptadosCount,
    setAdoptadosCount,
    denunciasCount,
    setDenunciasCount,
    voluntariosCount,
    setVoluntariosCount,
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
  };
}