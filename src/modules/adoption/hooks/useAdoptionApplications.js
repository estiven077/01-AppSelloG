// Archivo: src/modules/adoption/hooks/useAdoptionApplications.js

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/shared/services/queryKeys';
import { sortByCreatedAt } from '@/shared/utils/sort';
import { createAdoptionApplication, listMyApplications } from '../services/adoptionService';

/** Solicitudes de adopción del usuario, la más reciente primero. */
export const useMyApplications = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.applications.mine,
    queryFn: listMyApplications,
    enabled,
    select: sortByCreatedAt,
  });

/** Envía una solicitud y refresca las listas que dependen de ella. */
export const useCreateAdoptionApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAdoptionApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.applications.mine });
      queryClient.invalidateQueries({ queryKey: queryKeys.applications.foundation });
      queryClient.invalidateQueries({ queryKey: queryKeys.pets.public });
    },
  });
};
