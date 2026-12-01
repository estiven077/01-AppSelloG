// Archivo: src/api/endpoints/admin.js

import apiClient from '../client';
import { boolToNumber, compact } from '../../utils/values';

export const getAdminStats = async () => {
  const { data } = await apiClient.get('/admin/stats');
  return data;
};

export const listCivilUsers = async () => {
  const { data } = await apiClient.get('/admin/users/civiles');
  return data;
};

export const listAdminUsers = async () => {
  const { data } = await apiClient.get('/admin/users/administradores');
  return data;
};

export const listFoundations = async () => {
  const { data } = await apiClient.get('/admin/foundations');
  return data;
};

/** PUT /admin/foundations/{id}/verification */
export const verifyFoundation = async ({ id, Estado_verificacion, Motivo_rechazo }) => {
  const { data } = await apiClient.put(`/admin/foundations/${id}/verification`, {
    Estado_verificacion,
    Motivo_rechazo,
  });
  return data;
};

export const listAdminDenunciations = async () => {
  const { data } = await apiClient.get('/admin/denunciations');
  return data;
};

/** PUT /admin/denunciations/{id}/assign */
export const assignDenunciation = async ({ id, Id_fundacion_asignada }) => {
  const { data } = await apiClient.put(`/admin/denunciations/${id}/assign`, {
    Id_fundacion_asignada,
  });
  return data;
};

export const listAdminPets = async () => {
  const { data } = await apiClient.get('/admin/pets');
  return data;
};

export const getAdminSettings = async () => {
  const { data } = await apiClient.get('/admin/settings');
  return data;
};

export const updateAdminSettings = async (payload) => {
  const body = compact({
    ...payload,
    Notificaciones_activas:
      payload.Notificaciones_activas === undefined
        ? undefined
        : boolToNumber(payload.Notificaciones_activas),
    Modo_mantenimiento:
      payload.Modo_mantenimiento === undefined
        ? undefined
        : boolToNumber(payload.Modo_mantenimiento),
  });
  const { data } = await apiClient.put('/admin/settings', body);
  return data;
};
