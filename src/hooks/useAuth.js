// Archivo: src/hooks/useAuth.js

import { useCallback, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  getMe,
  login,
  logout,
  registerCivil,
  registerFoundation,
  updateProfile,
  updateProfilePhoto,
} from '../api/auth';
import { useSessionStore, getRoleName } from '../store/session';
import { queryKeys } from './queryKeys';

export const useSession = () => {
  const token = useSessionStore((state) => state.token);
  const usuario = useSessionStore((state) => state.usuario);
  const hydrated = useSessionStore((state) => state.hydrated);
  return { token, usuario, hydrated, role: getRoleName(usuario) };
};

/** Hidrata token/usuario desde SecureStore al iniciar la app. */
export const useSessionBootstrap = () => {
  const hydrate = useSessionStore((state) => state.hydrate);
  const hydrated = useSessionStore((state) => state.hydrated);

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrate, hydrated]);

  return hydrated;
};

export const useMe = () => {
  const { token } = useSession();
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: getMe,
    enabled: Boolean(token),
    retry: (failureCount, error) => (error?.status === 401 ? false : failureCount < 2),
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: login,
    onSuccess: async (data) => {
      await setSession({ token: data.token, usuario: data.usuario });
      queryClient.setQueryData(queryKeys.me, data.usuario);
    },
  });
};

export const useRegisterCivil = () => {
  const queryClient = useQueryClient();
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: registerCivil,
    onSuccess: async (data) => {
      await setSession({ token: data.token, usuario: data.usuario });
      queryClient.setQueryData(queryKeys.me, data.usuario);
    },
  });
};

export const useRegisterFoundation = () => useMutation({ mutationFn: registerFoundation });

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearSession = useSessionStore((state) => state.clearSession);

  return useMutation({
    mutationFn: logout,
    onSettled: async () => {
      queryClient.clear();
      // logout() ya limpia el store; se asegura el estado aunque haya fallado.
      await clearSession({ notify: true });
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const setUser = useSessionStore((state) => state.setUser);

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: async (usuario) => {
      await setUser(usuario);
      queryClient.setQueryData(queryKeys.me, usuario);
    },
  });
};

export const useUpdateProfilePhoto = () => {
  const queryClient = useQueryClient();
  const setUser = useSessionStore((state) => state.setUser);

  return useMutation({
    mutationFn: updateProfilePhoto,
    onSuccess: async (usuario) => {
      await setUser(usuario);
      queryClient.setQueryData(queryKeys.me, usuario);
    },
  });
};

/** Refresca /me en segundo plano para mantener el rol derivado actualizado. */
export const useRefreshMe = () => {
  const queryClient = useQueryClient();
  return useCallback(
    () => queryClient.invalidateQueries({ queryKey: queryKeys.me }),
    [queryClient],
  );
};
