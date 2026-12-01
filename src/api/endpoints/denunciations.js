// Archivo: src/api/endpoints/denunciations.js

import apiClient from '../client';

/** GET /denunciations/mine */
export const listMyDenunciations = async () => {
  const { data } = await apiClient.get('/denunciations/mine');
  return data;
};

/** PATCH /denunciations/{id}/status */
export const updateDenunciationStatus = async ({ id, Estado_denuncia }) => {
  const { data } = await apiClient.patch(`/denunciations/${id}/status`, {
    Estado_denuncia,
  });
  return data;
};

/** PATCH /denunciations/{id}/claim -> 409 si ya está asignada. */
export const claimDenunciation = async (id) => {
  const { data } = await apiClient.patch(`/denunciations/${id}/claim`);
  return data;
};
