// Archivo: src/hooks/useDenunciations.js

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  claimDenunciation,
  createDenunciation,
  listAdminDenunciations,
  listMyDenunciations,
  listPublicDenunciations,
  updateDenunciationStatus,
} from '../api';
import { queryKeys } from './queryKeys';
import { sortByDate } from '../utils/sort';

export const usePublicDenunciations = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.denunciations.feed,
    queryFn: listPublicDenunciations,
    enabled,
    select: (data) => sortByDate(data, 'Fecha_denuncia'),
  });

export const useMyDenunciations = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.denunciations.mine,
    queryFn: listMyDenunciations,
    enabled,
    select: (data) => sortByDate(data, 'Fecha_denuncia'),
  });

export const useAdminDenunciations = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.denunciations.admin,
    queryFn: listAdminDenunciations,
    enabled,
    select: (data) => sortByDate(data, 'Fecha_denuncia'),
  });

const invalidateDenunciationLists = (queryClient) => {
  queryClient.invalidateQueries({ queryKey: queryKeys.denunciations.feed });
  queryClient.invalidateQueries({ queryKey: queryKeys.denunciations.mine });
  queryClient.invalidateQueries({ queryKey: queryKeys.denunciations.admin });
  queryClient.invalidateQueries({ queryKey: queryKeys.admin.stats });
};

export const useCreateDenunciation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createDenunciation,
    onSuccess: () => invalidateDenunciationLists(queryClient),
  });
};

export const useUpdateDenunciationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateDenunciationStatus,
    onSuccess: () => invalidateDenunciationLists(queryClient),
  });
};

export const useClaimDenunciation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: claimDenunciation,
    onSuccess: () => invalidateDenunciationLists(queryClient),
  });
};
