// src/modules/favoritos/services/favoritosService.js

// Aquí irán las peticiones HTTP (GET, POST, DELETE) hacia el backend de Laravel
// cuando conectes la persistencia remota de favoritos.

export const favoritosService = {
  async getFavorites() {
    return [];
  },

  async toggleFavorite(petId) {
    return { id: petId };
  },
};