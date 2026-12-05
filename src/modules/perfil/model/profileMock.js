// Datos de ejemplo del perfil. PENDIENTE: reemplazar por el usuario real (useSesion / GET /me).
export const PERFIL_INICIAL = {
  // Datos de perfil (ejemplo)
  nombre: "Camila Restrepo",
  correo: "camila.pets@sos.co",
  telefono: "+57 312 894 0021",
  documento: "1061234567",
  tipoDocumento: "cedula_ciudadania",
  fecha: "15/05/1998",
  ocupacion: "Médica Veterinaria",
  ciudad: "Popayán, Colombia",
  descripcion:
    "Amante incondicional de los animales, rescatista independiente y hogar de paso para perritos y gatitos en rehabilitación.",
  fotoPerfil: null,
  amigos: 106,
  seguidores: 81,
  rescates: 42,

  // NUEVO: rol del usuario ("usuario" o "fundacion")
  rol: "usuario",

  // NUEVO: datos del registro (se llenan al registrarse)
  registro: {
    rol: "",
    tipoDocumento: "",
    documento: "",
    nombre: "",
    nombreFundacion: "",
    representanteLegal: "",
    telefono: "",
    ciudadDireccion: "",
    email: "",
    password: "",
  },
};
