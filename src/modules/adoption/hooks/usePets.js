// Archivo: src/modules/adoption/hooks/usePets.js

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/shared/services/queryKeys';
import { sortPets } from '@/shared/utils/sort';
import { listPublicPets } from '../services/adoptionService';

export const usePublicPets = ({ enabled = true } = {}) =>
  useQuery({
    queryKey: queryKeys.pets.public,
    queryFn: listPublicPets,
    enabled,
    select: sortPets,
  });
