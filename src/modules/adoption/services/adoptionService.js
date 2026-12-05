// Archivo: src/modules/adoption/services/adoptionService.js

import apiClient from '@/shared/services/client';
import { boolToNumber, compact } from '@/shared/utils/values';

/** GET /pets -> mascotas disponibles (feed público). */
export const listPublicPets = async () => {
  const { data } = await apiClient.get('/pets');
  return data;
};

/** POST /adoption-applications */
export const createAdoptionApplication = async (payload) => {
  const body = compact({
    Id_mascota: payload.Id_mascota,
    Mensaje_presentacion: payload.Mensaje_presentacion,
    Experiencia_mascotas: payload.Experiencia_mascotas,
    Tiempo_disponible: payload.Tiempo_disponible,
    Compromiso_veterinario:
      payload.Compromiso_veterinario === undefined
        ? undefined
        : boolToNumber(payload.Compromiso_veterinario),
  });
  const { data } = await apiClient.post('/adoption-applications', body);
  return data;
};

/** GET /adoption-applications/mine -> [] si no hay perfil civil. */
export const listMyApplications = async () => {
  const { data } = await apiClient.get('/adoption-applications/mine');
  return data;
};
