// Archivo: src/hooks/usePets.js

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  createFoundationPet,
  listAdminPets,
  listFoundationPets,
  listPublicPets,
  updateFoundationPet,
} from '../api';
import { queryKeys } from './queryKeys';
import { sortPets } from '../utils/sort';

export const usePublicPets = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.pets.public,
    queryFn: listPublicPets,
    enabled,
    select: sortPets,
  });

export const useFoundationPets = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.pets.foundation,
    queryFn: listFoundationPets,
    enabled,
    select: sortPets,
  });

export const useAdminPets = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.pets.admin,
    queryFn: listAdminPets,
    enabled,
    select: sortPets,
  });

const invalidatePetLists = (queryClient) => {
  queryClient.invalidateQueries({ queryKey: queryKeys.pets.public });
  queryClient.invalidateQueries({ queryKey: queryKeys.pets.foundation });
  queryClient.invalidateQueries({ queryKey: queryKeys.pets.admin });
  queryClient.invalidateQueries({ queryKey: queryKeys.admin.stats });
};

export const useCreateFoundationPet = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFoundationPet,
    onSuccess: () => invalidatePetLists(queryClient),
  });
};

export const useUpdateFoundationPet = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateFoundationPet,
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.pets.foundation, (old) =>
        Array.isArray(old)
          ? old.map((pet) =>
              String(pet.Id_mascota) === String(variables.id) ? data : pet,
            )
          : old,
      );
      invalidatePetLists(queryClient);
    },
  });
};
