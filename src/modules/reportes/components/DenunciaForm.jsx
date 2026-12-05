//denuncia form
import React, { useState } from "react";
import { View } from "react-native";
import { styles } from "../../../../styles/Reportes.js";
import {
  ANIMALES,
  ERROR_FOTOS,
  MIN_FOTOS,
  TIPOS_DENUNCIA,
  URGENCIAS,
  labelDe,
} from "../model/reportesModel";
import { BotonEnviar, SelectField, TextField } from "./FormFields";
import EvidenciaPicker from "./EvidenciaPicker";

export default function DenunciaForm({ onSubmit, onInvitado, colors }) {
  const [form, setForm] = useState({
    tipo: "",
    otraSituacion: "",
    animal: "",
    cantidad: "",
    urgencia: "",
    zona: "",
    referencia: "",
    descripcion: "",
    fotos: [],
  });
  const [errors, setErrors] = useState({});
  const [openSelect, setOpenSelect] = useState(null);

  const setField = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErrors((prev) => ({ ...prev, [campo]: undefined }));
  };

  const toggle = (nombre) =>
    setOpenSelect((actual) => (actual === nombre ? null : nombre));

  const elegir = (campo, valor) => {
    setField(campo, valor);
    setOpenSelect(null);
  };

  function validar() {
    const e = {};
    if (!form.tipo) e.tipo = "Selecciona el tipo de situación";
    if (form.tipo === "otro" && !form.otraSituacion.trim())
      e.otraSituacion = "Indica cuál es la situación";
    if (!form.animal) e.animal = "Selecciona el animal";
    if (form.cantidad && !/^\d+$/.test(form.cantidad.trim()))
      e.cantidad = "Escribe solo números";
    if (!form.urgencia) e.urgencia = "Selecciona la urgencia";
    if (!form.zona.trim()) e.zona = "Escribe la zona, barrio o dirección";
    if (!form.descripcion.trim()) e.descripcion = "Describe lo que ocurre";
    if (form.fotos.length < MIN_FOTOS) e.fotos = ERROR_FOTOS;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function enviar() {
    if (onInvitado()) return;
    if (!validar()) return;

    const detalles = [`Urgencia: ${form.urgencia}`];
    if (form.cantidad.trim()) detalles.push(`Cantidad: ${form.cantidad.trim()}`);
    if (form.referencia.trim())
      detalles.push(`Referencia: ${form.referencia.trim()}`);

    onSubmit({
      categoria: "denuncia",
      tipo: form.tipo,
      tipoLabel:
        form.tipo === "otro"
          ? form.otraSituacion.trim()
          : labelDe(TIPOS_DENUNCIA, form.tipo),
      animal: form.animal,
      zona: form.zona.trim(),
      descripcion: form.descripcion.trim(),
      detalles,
      fotos: form.fotos,
    });
  }

  return (
    <View style={styles.formGroup}>
      <SelectField
        icon="alert-circle-outline"
        placeholder="Tipo de situación *"
        value={form.tipo}
        options={TIPOS_DENUNCIA}
        isOpen={openSelect === "tipo"}
        onToggle={() => toggle("tipo")}
        onSelect={(v) => elegir("tipo", v)}
        error={errors.tipo}
        colors={colors}
      />

      {form.tipo === "otro" && (
        <TextField
          icon="create-outline"
          placeholder="¿Cual es la situacion? *"
          value={form.otraSituacion}
          onChangeText={(t) => setField("otraSituacion", t)}
          error={errors.otraSituacion}
          colors={colors}
        />
      )}

      <SelectField
        icon="paw-outline"
        placeholder="Animal *"
        value={form.animal}
        options={ANIMALES}
        isOpen={openSelect === "animal"}
        onToggle={() => toggle("animal")}
        onSelect={(v) => elegir("animal", v)}
        error={errors.animal}
        colors={colors}
      />

      <TextField
        icon="layers-outline"
        placeholder="Cantidad de animales afectados (opcional)"
        value={form.cantidad}
        onChangeText={(t) => setField("cantidad", t)}
        keyboardType="numeric"
        error={errors.cantidad}
        colors={colors}
      />

      <SelectField
        icon="speedometer-outline"
        placeholder="Nivel de urgencia *"
        value={form.urgencia}
        options={URGENCIAS}
        isOpen={openSelect === "urgencia"}
        onToggle={() => toggle("urgencia")}
        onSelect={(v) => elegir("urgencia", v)}
        error={errors.urgencia}
        colors={colors}
      />

      <TextField
        icon="location-outline"
        placeholder="Zona / ciudad / barrio / direccion *"
        value={form.zona}
        onChangeText={(t) => setField("zona", t)}
        error={errors.zona}
        colors={colors}
      />

      <TextField
        icon="navigate-outline"
        placeholder="Punto de referencia (opcional)"
        value={form.referencia}
        onChangeText={(t) => setField("referencia", t)}
        colors={colors}
      />

      <TextField
        icon="document-text-outline"
        placeholder="Describe que esta ocurriendo y el estado del animal *"
        value={form.descripcion}
        onChangeText={(t) => setField("descripcion", t)}
        multiline
        error={errors.descripcion}
        colors={colors}
      />

      <EvidenciaPicker
        fotos={form.fotos}
        onChange={(f) => setField("fotos", f)}
        error={errors.fotos}
        colors={colors}
      />

      <BotonEnviar
        texto="Enviar Denuncia y Notificar"
        onPress={enviar}
        colors={colors}
      />
    </View>
  );
}