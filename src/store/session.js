// Archivo: src/store/session.js


import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

import { ROLE_NAMES } from '../types/api';

const TOKEN_KEY = 'sello_guardian_token';
const USER_KEY = 'sello_guardian_usuario';
const FALLBACK_PREFIX = 'sg_fallback_';

let unauthorizedHandler = null;

/** Registra la acción a ejecutar cuando el servidor responde 401. */
export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = typeof handler === 'function' ? handler : null;
};

const isWeb = typeof window !== 'undefined' && typeof window.document !== 'undefined';

const readSecure = async (key) => {
  if (isWeb) return AsyncStorage.getItem(`${FALLBACK_PREFIX}${key}`);
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    // En algunos emuladores/dispositivos el keystore puede fallar; el fallback
    // mantiene la sesión usable sin romper la app.
    return AsyncStorage.getItem(`${FALLBACK_PREFIX}${key}`);
  }
};

const writeSecure = async (key, value) => {
  if (isWeb) {
    await AsyncStorage.setItem(`${FALLBACK_PREFIX}${key}`, value);
    return;
  }
  try {
    await SecureStore.setItemAsync(key, value);
  } catch {
    await AsyncStorage.setItem(`${FALLBACK_PREFIX}${key}`, value);
  }
};

const deleteSecure = async (key) => {
  try {
    if (!isWeb) await SecureStore.deleteItemAsync(key);
  } catch {
    // nothing to do
  }
  try {
    await AsyncStorage.removeItem(`${FALLBACK_PREFIX}${key}`);
  } catch {
    // nothing to do
  }
};

export const getRoleName = (usuario) => usuario?.role?.Nombre_rol ?? null;

export const useSessionStore = create((set, get) => ({
  token: null,
  usuario: null,
  hydrated: false,

  hydrate: async () => {
    try {
      const [token, rawUser] = await Promise.all([
        readSecure(TOKEN_KEY),
        readSecure(USER_KEY),
      ]);
      let usuario = null;
      if (rawUser) {
        try {
          usuario = JSON.parse(rawUser);
        } catch {
          await deleteSecure(USER_KEY);
        }
      }
      set({ token: token || null, usuario, hydrated: true });
      return { token, usuario };
    } catch {
      set({ hydrated: true });
      return { token: null, usuario: null };
    }
  },

  /** Guarda token + usuario tras login o registro civil. */
  setSession: async ({ token, usuario }) => {
    if (token) await writeSecure(TOKEN_KEY, token);
    if (usuario) await writeSecure(USER_KEY, JSON.stringify(usuario));
    set({ token: token ?? get().token, usuario: usuario ?? get().usuario, hydrated: true });
  },

  /** Actualiza el usuario (por ejemplo tras /me o /perfil). */
  setUser: async (usuario) => {
    if (usuario) await writeSecure(USER_KEY, JSON.stringify(usuario));
    set({ usuario, hydrated: true });
  },

  clearSession: async ({ notify = true } = {}) => {
    await Promise.all([deleteSecure(TOKEN_KEY), deleteSecure(USER_KEY)]);
    set({ token: null, usuario: null, hydrated: true });
    if (notify && unauthorizedHandler) unauthorizedHandler();
  },
}));

/** Para el interceptor: lee el token aun si el store aún no se hidrató. */
export const readToken = async () => {
  const current = useSessionStore.getState().token;
  if (current) return current;
  return readSecure(TOKEN_KEY);
};

export const getSessionRole = () => getRoleName(useSessionStore.getState().usuario);

export const isRole = (role) => {
  if (!role) return false;
  return getSessionRole() === role;
};

export const landingForRole = (role) => {
  switch (role) {
    case ROLE_NAMES.ADMIN:
      return 'AdminHome';
    case ROLE_NAMES.FOUNDATION:
      return 'FoundationHome';
    case ROLE_NAMES.CIVIL:
      return 'CivilHome';
    default:
      return 'Login';
  }
};
