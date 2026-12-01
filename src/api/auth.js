// Archivo: src/api/auth.js

import apiClient from './client';
import { appendEvidencias, appendPhoto } from '../utils/files';
import { compact } from '../utils/values';
import { useSessionStore } from '../store/session';

/** POST /register -> { token, usuario } */
export const registerCivil = async ({ Nombre_completo, email, password }) => {
  const { data } = await apiClient.post(
    '/register',
    compact({ Nombre_completo, email, password }),
    { skipAuthRedirect: true },
  );
  return data;
};

/**
 * POST /register/foundation -> { message } SIN token.
 * La fundación queda pendiente de verificación por un admin.
 */
export const registerFoundation = async (payload) => {
  const { evidencias = [], ...fields } = payload;
  const body = compact(fields);

  let data;
  if (evidencias.length) {
    const form = new FormData();
    Object.entries(body).forEach(([key, value]) => form.append(key, String(value)));
    appendEvidencias(form, evidencias);
    ({ data } = await apiClient.post('/register/foundation', form, {
      skipAuthRedirect: true,
    }));
  } else {
    ({ data } = await apiClient.post('/register/foundation', body, {
      skipAuthRedirect: true,
    }));
  }
  return data;
};

/** POST /login -> { token, usuario } */
export const login = async ({ email, password }) => {
  const { data } = await apiClient.post(
    '/login',
    { email, password },
    { skipAuthRedirect: true },
  );
  return data;
};

/** POST /logout -> 204. Borra la sesión local aunque falle la red. */
export const logout = async () => {
  try {
    await apiClient.post('/logout');
  } catch {
    // El logout local siempre se completa.
  }
  await useSessionStore.getState().clearSession();
};

/** GET /me */
export const getMe = async () => {
  const { data } = await apiClient.get('/me');
  return data;
};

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
