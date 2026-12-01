// Archivo: src/api/client.js

import axios from 'axios';

import { readToken, useSessionStore } from '../store/session';

const rawBaseUrl =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://api.selloguardian.test/api';

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const MESSAGES = {
  400: 'La solicitud no es válida. Revisa los datos e inténtalo de nuevo.',
  401: 'Tu sesión expiró o las credenciales no son correctas.',
  403: 'No tienes permiso para realizar esta acción.',
  404: 'No encontramos la información solicitada.',
  409: 'Esta acción ya fue realizada por otro usuario o el recurso ya está asignado.',
  422: 'Revisa los campos marcados e inténtalo de nuevo.',
  429: 'Demasiadas solicitudes. Espera un momento y vuelve a intentarlo.',
  500: 'El servidor tuvo un problema. Inténtalo de nuevo más tarde.',
  503: 'El servicio no está disponible en este momento.',
};

const NETWORK_MESSAGE =
  'No pudimos conectar con el servidor. Revisa tu conexión y la URL de la API.';

const flattenMessages = (value) => {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(flattenMessages);
  }
  return [];
};

/**
 * Normaliza cualquier error de Axios a una forma única para la UI:
 * { status, message, fieldErrors, code }
 */
export const normalizeApiError = (error) => {
  const response = error?.response;
  const status = response?.status ?? error?.status ?? null;
  const data = response?.data;

  let fieldErrors = {};
  const rawErrors = data?.errors ?? data?.fieldErrors;
  if (rawErrors && typeof rawErrors === 'object' && !Array.isArray(rawErrors)) {
    Object.entries(rawErrors).forEach(([field, value]) => {
      fieldErrors[field] = flattenMessages(value);
    });
  }

  let message = data?.message ?? error?.message;

  if (status === 401) {
    message = data?.message ?? MESSAGES[401];
  } else if (status === 422) {
    message = typeof data?.message === 'string' ? data.message : MESSAGES[422];
  } else if (status === 403) {
    message = typeof data?.message === 'string' ? data.message : MESSAGES[403];
  } else if (status === 404) {
    message = typeof data?.message === 'string' ? data.message : MESSAGES[404];
  } else if (status === 409) {
    message = typeof data?.message === 'string' ? data.message : MESSAGES[409];
  } else if (status === 429) {
    message = MESSAGES[429];
  } else if (status >= 500) {
    message = MESSAGES[status] ?? MESSAGES[500];
  } else if (!response && !message) {
    message = NETWORK_MESSAGE;
  }

  if (error?.code === 'ECONNABORTED') {
    message = 'La solicitud tardó demasiado. Vuelve a intentarlo.';
  }

  return {
    status,
    message: message || NETWORK_MESSAGE,
    fieldErrors,
    code: error?.code ?? null,
    data,
  };
};

export const getErrorMessage = (error) => normalizeApiError(error).message;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await readToken();
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    // No fijar Content-Type para FormData: React Native / Axios debe construir
    // el boundary multipart automáticamente.
    return config;
  },
  (error) => Promise.reject(normalizeApiError(error)),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const normalized = normalizeApiError(error);
    const config = error?.config ?? {};

    if (normalized.status === 401) {
      // Siempre se limpia el token local, incluso en login (donde no queremos
      // redirigir porque ya estamos en la pantalla de autenticación).
      await useSessionStore.getState().clearSession({
        notify: !config.skipAuthRedirect,
      });
    }

    return Promise.reject(normalized);
  },
);

export default apiClient;
