// Archivo: src/api/endpoints/foundation.js

import apiClient from '../client';
import { appendPhoto } from '../../utils/files';
import { boolToNumber, compact } from '../../utils/values';

const PET_BOOLEAN_FIELDS = ['Vacunado', 'Esterilizado', 'Desparasitado'];

const normalizePetPayload = (payload) => {
  const body = { ...payload };
  PET_BOOLEAN_FIELDS.forEach((field) => {
    if (body[field] !== undefined) body[field] = boolToNumber(body[field]);
  });
  return compact(body);
};

const bodyForPetRequest = (payload) => {
  const { Foto, ...fields } = payload;
  const body = normalizePetPayload(fields);
  if (!Foto) return body;

  const form = new FormData();
  Object.entries(body).forEach(([key, value]) => form.append(key, String(value)));
  appendPhoto(form, 'Foto', Foto);
  return form;
};

/** GET /foundation/pets -> mascotas propias en cualquier estado. */
export const listFoundationPets = async () => {
  const { data } = await apiClient.get('/foundation/pets');
  return data;
};

/** POST /foundation/pets -> Estado_adopcion 'en_cuarentena' en el backend. */
export const createFoundationPet = async (payload) => {
  const { data } = await apiClient.post('/foundation/pets', bodyForPetRequest(payload));
  return data;
};

/** PUT /foundation/pets/{id} -> campos parciales. */
export const updateFoundationPet = async ({ id, ...payload }) => {
  const { data } = await apiClient.put(`/foundation/pets/${id}`, bodyForPetRequest(payload));
  return data;
};

/** GET /foundation/adoption-applications */
export const listFoundationApplications = async () => {
  const { data } = await apiClient.get('/foundation/adoption-applications');
  return data;
};

/** PUT /foundation/adoption-applications/{id} */
export const updateFoundationApplication = async ({
  id,
  Estado_solicitud,
  Comentarios_fundacion,
}) => {
  const { data } = await apiClient.put(`/foundation/adoption-applications/${id}`, {
    Estado_solicitud,
    Comentarios_fundacion,
  });
  return data;
};

/** PUT /foundation/profile -> campos parciales. */
export const updateFoundationProfile = async (payload) => {
  const { data } = await apiClient.put('/foundation/profile', compact(payload));
  return data;
};
