// Archivo: src/modules/profile/hooks/useProfile.js

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/shared/services/queryKeys';
import { useSessionStore } from '@/shared/services/session';
import { updateProfile, updateProfilePhoto } from '../services/profileService';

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
