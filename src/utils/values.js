// Archivo: src/utils/values.js

/** Normaliza booleanos que Laravel/PHP puede enviar como 0/1, true/false o '0'/'1'. */
export const bool = (value) => value === true || value === 1 || value === '1';

/** Convierte un booleano real a 1/0 para el payload (nunca envía cadenas). */
export const boolToNumber = (value) => (bool(value) ? 1 : 0);

export const isDefined = (value) => value !== undefined && value !== null && value !== '';

/** Elimina claves vacías para no enviar campos opcionales como strings vacíos. */
export const compact = (payload) =>
  Object.fromEntries(Object.entries(payload).filter(([, value]) => isDefined(value)));

export const toNumberOrUndefined = (value) => {
  if (!isDefined(value)) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};
