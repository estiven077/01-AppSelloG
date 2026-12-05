// Archivo: src/modules/profile/services/profileService.js

import apiClient from '@/shared/services/client';
import { appendPhoto } from '@/shared/utils/files';
import { compact } from '@/shared/utils/values';

/** PUT /perfil */
export const updateProfile = async (payload) => {
  const { data } = await apiClient.put('/perfil', compact(payload));
  return data;
};

/** POST /perfil/foto (multipart: Foto) */
export const updateProfilePhoto = async (file) => {
  const form = new FormData();
  appendPhoto(form, 'Foto', file);
  const { data } = await apiClient.post('/perfil/foto', form);
  return data;
};
