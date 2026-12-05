// src/modules/favoritos/hooks/useFavoritos.js

import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { formatFavoritePet } from "../model/favoritosModelo";

export function useFavoritos() {
  const params = useLocalSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [favorites, setFavorites] = useState([]);

  // Estado para el modal de detalle con toda la información real
  const [detalleMascotaModal, setDetalleMascotaModal] = useState(null);

  // Sincronizar parámetros entrantes desde el Home con la información REAL
  useEffect(() => {
    if (params?.newPet) {
      try {
        const petData = JSON.parse(params.newPet);
        setFavorites((prevFavorites) => {
          const exists = prevFavorites.find((item) => item.id === petData.id);
          if (exists) {
            return prevFavorites.map((item) =>
              item.id === petData.id ? { ...item, isFavorite: true } : item
            );
          } else {
            const formattedPet = formatFavoritePet(petData);
            return [formattedPet, ...prevFavorites];
          }
        });
      } catch (error) {
        console.error("Error al procesar la mascota enviada:", error);
      }
    }
  }, [params?.newPet, params?.t]);

  // Alternar o remover de favoritos
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const filteredFavorites = favorites.filter((item) => {
    if (!item.isFavorite) return false;

    const matchesCategory =
      selectedCategory === "Todos" ||
      item.type.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory === "Cachorros" &&
        item.age?.toLowerCase().includes("mes"));

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.location &&
        item.location.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  function handleIniciarAdopcion(pet) {
    setDetalleMascotaModal(null);
    Alert.alert(
      "Formulario de Adopción",
      `Iniciando proceso de adopción responsable para ${pet.name}.`
    );
  }

  const totalFavoritesCount = favorites.filter((f) => f.isFavorite).length;

  return {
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
  };
}