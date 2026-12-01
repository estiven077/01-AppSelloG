// Archivo: src/types/api.js

/**
 * Contrato de la API Sello Guardián.
 *
 * Este archivo es JavaScript; los tipos se documentan con JSDoc para que los
 * editores y `tsc --checkJs` puedan ayudar sin migrar el proyecto a TypeScript.
 * Los nombres de campo se conservan EXACTAMENTE como los devuelve Laravel
 * (PascalCase). No se mapean a camelCase en la capa de red.
 */

/**
 * @typedef {'admin' | 'fundacion' | 'civil'} RoleName
 * @typedef {0|1|boolean|'0'|'1'} BoolLike
 *
 * @typedef {object} Role
 * @property {number} Id_rol
 * @property {string} Nombre_rol
 *
 * @typedef {object} UserCivil
 * @property {number} Id_user_civil
 * @property {number} Id_usuario
 * @property {string} [Documento_identidad]
 * @property {string} [Fecha_nacimiento]
 * @property {string} [Tipo_vivienda]
 * @property {BoolLike} [Tiene_hijos]
 * @property {string} [Ocupacion]
 *
 * @typedef {object} Foundation
 * @property {number} Id_fundacion
 * @property {number} Id_usuario
 * @property {string} Nombre_organizacion
 * @property {string} [Nombre_representante]
 * @property {string} [Cedula_representante]
 * @property {string} [Telefono]
 * @property {string} [Direccion]
 * @property {string} [Estado_verificacion]
 * @property {string} [Motivo_rechazo]
 * @property {number} [Capacidad]
 * @property {string} [Redes]
 * @property {string} [Descripcion]
 *
 * @typedef {object} Usuario
 * @property {number} id
 * @property {string} Nombre_completo
 * @property {string} email
 * @property {Role} [role]
 * @property {UserCivil|null} [userCivil]
 * @property {Foundation|null} [foundation]
 * @property {string} [Foto]
 * @property {string} [Foto_url]
 *
 * @typedef {object} Evidence
 * @property {number} id
 * @property {string} Ruta_evidencia
 * @property {string} [url]
 * @property {string} [Tipo]
 *
 * @typedef {object} FoundationRef
 * @property {number} id
 * @property {string} Nombre_organizacion
 * @property {string} [Telefono]
 *
 * @typedef {object} Reporter
 * @property {'anonimo'|'fundacion'|'civil'} tipo
 * @property {string} nombre
 *
 * @typedef {object} Mascota
 * @property {number} Id_mascota
 * @property {string} Nombre
 * @property {string} Especie
 * @property {string} [Raza]
 * @property {string|number} [Edad_estimada]
 * @property {string} [Tamano]
 * @property {string} [Estado_salud]
 * @property {string} [Descripcion_personalidad]
 * @property {string} [Sexo]
 * @property {string} [Temperamento]
 * @property {string} [Convivencia]
 * @property {BoolLike} [Vacunado]
 * @property {BoolLike} [Esterilizado]
 * @property {BoolLike} [Desparasitado]
 * @property {string} Estado_adopcion
 * @property {string} [Foto]
 * @property {string} [Foto_url]
 * @property {FoundationRef} [foundation]
 *
 * @typedef {object} Denuncia
 * @property {number} id
 * @property {string} Tipo_denuncia
 * @property {string} Descripcion_hecho
 * @property {string} Ubicacion
 * @property {string|number} [Latitud]
 * @property {string|number} [Longitud]
 * @property {BoolLike} [Anonima]
 * @property {'Alta'|'Media'|'Baja'} [Urgencia]
 * @property {string} Estado_denuncia
 * @property {string} Fecha_denuncia
 * @property {string} [Fecha_asignacion]
 * @property {Evidence[]} [evidences]
 * @property {FoundationRef|null} [fundacionAsignada]
 * @property {Reporter} [reportado_por]
 *
 * @typedef {object} SolicitudAdopcion
 * @property {number} id
 * @property {number} Id_mascota
 * @property {number} Id_user_civil
 * @property {string} Mensaje_presentacion
 * @property {string} Experiencia_mascotas
 * @property {string} Tiempo_disponible
 * @property {BoolLike} [Compromiso_veterinario]
 * @property {string} Estado_solicitud
 * @property {string} [Comentarios_fundacion]
 * @property {string} [created_at]
 * @property {Mascota} [pet]
 * @property {FoundationRef} [foundation]
 * @property {{user: Usuario}} [userCivil]
 */

/** @type {ReadonlyArray<RoleName>} */
export const ROLES = ['admin', 'fundacion', 'civil'];

export const ROLE_NAMES = Object.freeze({
  ADMIN: 'admin',
  FOUNDATION: 'fundacion',
  CIVIL: 'civil',
});

export const PET_STATES = Object.freeze([
  'disponible',
  'en_cuarentena',
  'en_proceso',
  'adoptado',
]);

export const DENUNCIATION_STATES = Object.freeze([
  'pendiente',
  'verificada',
  'en_rescate',
  'resuelta',
  'descartada',
]);

export const APPLICATION_STATES = Object.freeze([
  'pendiente',
  'en_evaluacion',
  'aprobada',
  'rechazada',
]);

export const VERIFICATION_STATES = Object.freeze([
  'verificada',
  'rechazada',
  'pendiente',
]);

export const URGENCIES = Object.freeze(['Alta', 'Media', 'Baja']);

export const EVIDENCE_MAX_FILES = 5;
export const EVIDENCE_MAX_BYTES = 20 * 1024 * 1024;
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const PET_PHOTO_MAX_BYTES = 4 * 1024 * 1024;

export const ALLOWED_EVIDENCE_MIME = Object.freeze([
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/webm',
]);

export const ALLOWED_EVIDENCE_EXTENSIONS = Object.freeze([
  'jpg',
  'jpeg',
  'png',
  'webp',
  'mp4',
  'webm',
]);
