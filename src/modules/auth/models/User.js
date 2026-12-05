// MODEL: representa al usuario autenticado y sus reglas básicas.
// No muestra interfaz ni navega: solo organiza los datos que llegan de Laravel.

export const ROLES = {
  ADMIN: 'admin',
  FUNDACION: 'fundacion',
  USUARIO: 'usuario',
};

// Convierte la respuesta de la API en el usuario que usa la app.
// Conserva todos los campos originales (id, role, name, email, ...).
export const crearUsuario = (datos) => {
  if (!datos) return null;
  return { ...datos, role: datos.role ?? datos.rol ?? null };
};

// La API puede responder { user: {...} } o el usuario directamente
export const extraerUsuario = (respuesta) =>
  crearUsuario(respuesta?.user ?? respuesta);

export const esAdmin = (user) => user?.role === ROLES.ADMIN;
export const esFundacion = (user) => user?.role === ROLES.FUNDACION;
export const puedeGestionar = (user) => esAdmin(user) || esFundacion(user);
