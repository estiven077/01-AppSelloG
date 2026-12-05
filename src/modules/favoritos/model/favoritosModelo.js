// src/modules/favoritos/model/favoritosModelo.js

export const CATEGORIES = ["Todos", "Perros", "Gatos", "Cachorros"];

export const FAVORITOS_COLORS = {
  heartIcon: "#F43F5E",
};

export function formatFavoritePet(petData) {
  return {
    id: petData.id,
    name: petData.name,
    type: petData.type || "Perros",
    breed: petData.breed || "Mestizo",
    age: petData.age || "2 años",
    gender: petData.gender || "Hembra",
    location: petData.location || "Popayán",
    image: petData.image,
    status: petData.status || "En Adopción",
    vaccines: petData.vaccines || "Al día (Rabia, Parvovirus)",
    medicalHistory:
      petData.medicalHistory || "Esterilizada, excelente salud general.",
    history:
      petData.history ||
      "Es una mascota muy juguetona, cariñosa y llena de energía.",
    weight: petData.weight || "10 kg",
    isFavorite: true,
  };
}