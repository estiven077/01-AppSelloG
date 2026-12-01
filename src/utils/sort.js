// Archivo: src/utils/sort.js

const asTime = (value) => {
  if (!value) return 0;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : 0;
};

const byId = (a, b) => Number(b.id ?? b.Id_mascota ?? 0) - Number(a.id ?? a.Id_mascota ?? 0);

/** La API devuelve arreglos completos; el orden se define en cliente. */
export const sortByDate = (items = [], field = 'Fecha_denuncia') =>
  [...items].sort((a, b) => asTime(b[field]) - asTime(a[field]) || byId(a, b));

export const sortByCreatedAt = (items = []) => sortByDate(items, 'created_at');

export const sortById = (items = []) => [...items].sort(byId);

export const sortPets = (items = []) => sortById(items);
