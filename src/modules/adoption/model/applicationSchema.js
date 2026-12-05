// Archivo: src/modules/adoption/model/applicationSchema.js

import * as yup from 'yup';

export const APPLICATION_INITIAL_VALUES = {
  Mensaje_presentacion: '',
  Experiencia_mascotas: '',
  Tiempo_disponible: '',
  Compromiso_veterinario: false,
};

/** Validación del formulario de solicitud de adopción (campos tal como los espera la API). */
export const applicationSchema = yup.object({
  Mensaje_presentacion: yup
    .string()
    .trim()
    .min(10, 'Cuéntanos un poco más sobre ti (mínimo 10 caracteres)')
    .required('Escribe tu mensaje de presentación'),
  Experiencia_mascotas: yup.string().trim().required('Cuéntanos tu experiencia con mascotas'),
  Tiempo_disponible: yup.string().trim().required('Indica el tiempo que puedes dedicarle'),
  Compromiso_veterinario: yup.boolean(),
});
