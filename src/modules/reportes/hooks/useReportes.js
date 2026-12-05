// src/modules/reportes/hooks/useReportes.js

import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../../../context/AuthContext";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ESTADOS,
  FALLBACK_COLORS,
  categoriaDe,
  colorEstado,
  normalizar,
} from "../model/reportesModel";
import { reportesService } from "../services/reportesService";

export function useReportes() {
  const { user } = useAuth();
  const router = useRouter();
  const { theme, colors: themeColors } = useTheme();
  const colors = { ...FALLBACK_COLORS, ...themeColors };

  const [mostrarModalInvitado, setMostrarModalInvitado] = useState(false);
  const esAdmin = user?.role === "admin" || user?.role === "fundacion";
  const usuarioId = user?.id || null;

  const [reportes, setReportes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [filtroCategoria, setFiltroCategoria] = useState("Todas");
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [expandidoId, setExpandidoId] = useState(null);

  useEffect(() => {
    cargarReportes();
  }, []);

  const verificarInvitado = () => {
    if (!user) {
      setMostrarModalInvitado(true);
      return true;
    }
    return false;
  };

  async function cargarReportes() {
    try {
      const registros = await reportesService.obtenerReportes();
      setReportes(registros);
    } catch (error) {
      console.log("Error cargando reportes:", error);
      Alert.alert("Error", "No fue posible cargar los registros.");
    }
  }

  async function guardarReportes(nuevosReportes) {
    try {
      await reportesService.guardarReportes(nuevosReportes);
      setReportes(nuevosReportes);
      return true;
    } catch (error) {
      console.log("Error guardando reportes:", error);
      Alert.alert("Error", "No fue posible guardar los registros.");
      return false;
    }
  }

  async function agregarRegistro(datos) {
    const nuevo = {
      id: `${Date.now()}`,
      creadorId: usuarioId ?? "usuario-local",
      estado: "Recibido",
      fecha: new Date().toLocaleDateString("es-CO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      ...datos,
    };

    const guardado = await guardarReportes([nuevo, ...reportes]);
    if (!guardado) return;

    setModalMode(null);

    Alert.alert(
      datos.categoria === "denuncia"
        ? "Denuncia registrada"
        : "Reporte registrado",
      "Tu caso se guardó correctamente y puedes consultar su estado."
    );
  }

  async function cambiarEstado(id, nuevoEstado) {
    if (!esAdmin) {
      Alert.alert(
        "Acceso restringido",
        "Solo el administrador puede actualizar el estado."
      );
      return;
    }

    const nuevosReportes = reportes.map((r) =>
      r.id === id
        ? {
            ...r,
            estado: nuevoEstado,
            actualizadoEn: new Date().toISOString(),
          }
        : r
    );

    await guardarReportes(nuevosReportes);
  }

  function seleccionarEstado(r) {
    Alert.alert("Actualizar estado", "Selecciona el estado del caso:", [
      ...ESTADOS.map((estado) => ({
        text: estado,
        onPress: () => cambiarEstado(r.id, estado),
      })),
      { text: "Cancelar", style: "cancel" },
    ]);
  }

  function confirmarEliminar(id) {
    if (!esAdmin) return;

    Alert.alert("Eliminar registro", "¿Seguro que quieres eliminar este caso?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await guardarReportes(reportes.filter((r) => r.id !== id));
        },
      },
    ]);
  }

  const misReportes = reportes.filter(
    (r) =>
      esAdmin || (usuarioId != null && String(r.creadorId) === String(usuarioId))
  );

  const totalDenuncias = misReportes.filter(
    (r) => categoriaDe(r) === "denuncia"
  ).length;
  const totalReportesSolo = misReportes.filter(
    (r) => categoriaDe(r) === "reporte"
  ).length;
  const totalAtendidos = misReportes.filter(
    (r) => r.estado === "Atendido"
  ).length;

  const reportesFiltrados = misReportes.filter((r) => {
    const texto = normalizar(busqueda);
    const camposBusqueda = [
      r.animal,
      r.zona,
      r.descripcion,
      r.tipoLabel,
      r.fecha,
      r.estado,
      ...(Array.isArray(r.detalles) ? r.detalles : []),
    ];

    const coincideBusqueda =
      !texto ||
      camposBusqueda.some((campo) => normalizar(campo).includes(texto));

    const coincideEstado = filtro === "Todos" || r.estado === filtro;
    const coincideCategoria =
      filtroCategoria === "Todas" || categoriaDe(r) === filtroCategoria;

    return coincideBusqueda && coincideEstado && coincideCategoria;
  });

  const hayFiltros =
    !!busqueda || filtro !== "Todos" || filtroCategoria !== "Todas";

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltro("Todos");
    setFiltroCategoria("Todas");
  };

  const getColorEstado = (estado) => colorEstado(estado, colors);

  const irALoginInvitado = () => {
    setMostrarModalInvitado(false);
    router.push("/(auth)/login");
  };

  return {
    theme,
    colors,
    esAdmin,
    busqueda,
    setBusqueda,
    filtro,
    setFiltro,
    filtroCategoria,
    setFiltroCategoria,
    mostrarFiltros,
    setMostrarFiltros,
    modalMode,
    setModalMode,
    expandidoId,
    setExpandidoId,
    mostrarModalInvitado,
    setMostrarModalInvitado,
    verificarInvitado,
    agregarRegistro,
    seleccionarEstado,
    confirmarEliminar,
    totalDenuncias,
    totalReportesSolo,
    totalAtendidos,
    reportesFiltrados,
    hayFiltros,
    limpiarFiltros,
    getColorEstado,
    irALoginInvitado,
  };
}