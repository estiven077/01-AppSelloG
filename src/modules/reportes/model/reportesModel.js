// src/modules/reportes/model/reportesModel.js

export const STORAGE_KEY = "@sello_guardian_reportes";

export const MIN_FOTOS = 2;
export const MAX_FOTOS = 5;
export const ERROR_FOTOS = `Agrega mínimo ${MIN_FOTOS} fotos como evidencia`;

export const FALLBACK_COLORS = {
  success: "#22c55e",
  error: "#ef4444",
  warning: "#f39c12",
  info: "#3b82f6",
};

export const TIPOS_DENUNCIA = [
  { value: "abuso", label: "Abuso físico" },
  { value: "abandono", label: "Abandono" },
  { value: "venta", label: "Venta ilegal" },
  { value: "otro", label: "Otra situación de riesgo" },
];

export const TIPOS_REPORTE = [
  { value: "perdido", label: "Animal perdido" },
  { value: "encontrado", label: "Animal encontrado" },
  { value: "herido", label: "Animal herido o enfermo" },
  { value: "otro", label: "Otro" },
];

export const ANIMALES = [
  { value: "Perro", label: "Perro" },
  { value: "Gato", label: "Gato" },
  { value: "Ave", label: "Ave" },
  { value: "Otro", label: "Otro" },
];

export const URGENCIAS = [
  { value: "Baja", label: "Baja" },
  { value: "Media", label: "Media" },
  { value: "Alta", label: "Alta (riesgo inmediato)" },
];

export const ESTADOS = ["Recibido", "En revision", "En atencion", "Atendido"];

export const CATEGORIAS_FILTRO = [
  { value: "Todas", label: "Todas", icon: "apps-outline" },
  { value: "denuncia", label: "Denuncias", icon: "alert-circle-outline" },
  { value: "reporte", label: "Reportes", icon: "flag-outline" },
];

export const labelDe = (opciones, valor) =>
  opciones.find((o) => o.value === valor)?.label || valor;

export const normalizar = (valor) =>
  String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export const categoriaDe = (r) => r.categoria || "denuncia";

export const colorEstado = (estado, colors) => {
  const e = normalizar(estado);
  if (e === "atendido") return colors.success;
  if (e === "en atencion") return colors.warning;
  if (e === "en revision") return colors.info;
  return colors.activePurple;
};