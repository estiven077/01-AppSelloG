// Archivo: src/api/endpoints/public.js

import apiClient from '../client';
import { appendEvidencias } from '../../utils/files';
import { boolToNumber, compact, toNumberOrUndefined } from '../../utils/values';

/** GET /pets -> mascotas disponibles (feed público). */
export const listPublicPets = async () => {
  const { data } = await apiClient.get('/pets');
  return data;
};

/** GET /denunciations -> feed público sin descartadas. */
export const listPublicDenunciations = async () => {
  const { data } = await apiClient.get('/denunciations');
  return data;
};

/** POST /denunciations -> admite invitado y evidencias[] opcionales. */
export const createDenunciation = async (payload) => {
  const { evidencias = [], ...rest } = payload;
  const fields = compact({
    ...rest,
    Latitud: toNumberOrUndefined(rest.Latitud),
    Longitud: toNumberOrUndefined(rest.Longitud),
    Anonima: rest.Anonima === undefined ? undefined : boolToNumber(rest.Anonima),
  });

  let body = fields;
  if (evidencias.length) {
    const form = new FormData();
    Object.entries(fields).forEach(([key, value]) => form.append(key, String(value)));
    appendEvidencias(form, evidencias);
    body = form;
  }

  const { data } = await apiClient.post('/denunciations', body, {
    skipAuthRedirect: true,
  });
  return data;
};

/** GET /settings/emergency-phone -> { Telefono_emergencia } */
export const getEmergencyPhone = async () => {
  const { data } = await apiClient.get('/settings/emergency-phone', {
    skipAuthRedirect: true,
  });
  return data;
};
