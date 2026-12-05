import React, { useState } from "react";
import { View } from "react-native";
import { styles } from "../../../../styles/Reportes.js";
import {
  ANIMALES,
  ERROR_FOTOS,
  MIN_FOTOS,
  TIPOS_REPORTE,
  labelDe,
} from "../model/reportesModel";
import {
  AnonimoToggle,
  BotonEnviar,
  SelectField,
  TextField,
} from "./FormFields";
import EvidenciaPicker from "./EvidenciaPicker";

export default function ReporteForm({ onSubmit, onInvitado, colors }) {
  const [form, setForm] = useState({
    tipo: "",
    otro: "",
    animal: "",
    nombreAnimal: "",
    zona: "",
    descripcion: "",
    contacto: "",
    fotos: [],
    anonimo: false,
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
    if (!form.tipo) e.tipo = "Selecciona el tipo de reporte";
    if (form.tipo === "otro" && !form.otro.trim())
      e.otro = "Indica de qué trata el reporte";
    if (!form.animal) e.animal = "Selecciona el animal";
    if (!form.zona.trim()) e.zona = "Escribe la zona, barrio o dirección";
    if (!form.descripcion.trim()) e.descripcion = "Describe el caso";
    if (!form.contacto.trim()) e.contacto = "Escribe un teléfono de contacto";
    else if (form.contacto.replace(/\D/g, "").length < 7)
      e.contacto = "Escribe un teléfono válido";
    if (form.fotos.length < MIN_FOTOS) e.fotos = ERROR_FOTOS;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function enviar() {
    if (onInvitado()) return;
    if (!validar()) return;

    const detalles = [`Contacto: ${form.contacto.trim()}`];
    if (form.nombreAnimal.trim())
      detalles.unshift(`Nombre: ${form.nombreAnimal.trim()}`);

    onSubmit({
      categoria: "reporte",
      tipo: form.tipo,
      tipoLabel:
        form.tipo === "otro"
          ? form.otro.trim()
          : labelDe(TIPOS_REPORTE, form.tipo),
      animal: form.animal,
      zona: form.zona.trim(),
      descripcion: form.descripcion.trim(),
      detalles,
      fotos: form.fotos,
      anonimo: form.anonimo,
    });
  }

  return (
    <View style={styles.formGroup}>
      <SelectField
        icon="flag-outline"
        placeholder="Tipo de reporte *"
        value={form.tipo}
        options={TIPOS_REPORTE}
        isOpen={openSelect === "tipo"}
        onToggle={() => toggle("tipo")}
        onSelect={(v) => elegir("tipo", v)}
        error={errors.tipo}
        colors={colors}
      />

      {form.tipo === "otro" && (
        <TextField
          icon="create-outline"
          placeholder="¿De qué trata el reporte? *"
          value={form.otro}
          onChangeText={(t) => setField("otro", t)}
          error={errors.otro}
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
        icon="pricetag-outline"
        placeholder="Nombre del animal (si lo conoces)"
        value={form.nombreAnimal}
        onChangeText={(t) => setField("nombreAnimal", t)}
        colors={colors}
      />

      <TextField
        icon="location-outline"
        placeholder="Zona / ciudad / barrio / dirección *"
        value={form.zona}
        onChangeText={(t) => setField("zona", t)}
        error={errors.zona}
        colors={colors}
      />

      <TextField
        icon="document-text-outline"
        placeholder="Descripción (color, tamaño, señas particulares...) *"
        value={form.descripcion}
        onChangeText={(t) => setField("descripcion", t)}
        multiline
        error={errors.descripcion}
        colors={colors}
      />

      <TextField
        icon="call-outline"
        placeholder="Teléfono de contacto *"
        value={form.contacto}
        onChangeText={(t) => setField("contacto", t)}
        keyboardType="phone-pad"
        error={errors.contacto}
        colors={colors}
      />

      <EvidenciaPicker
        fotos={form.fotos}
        onChange={(f) => setField("fotos", f)}
        error={errors.fotos}
        colors={colors}
      />

      <AnonimoToggle
        value={form.anonimo}
        onChange={(v) => setField("anonimo", v)}
        colors={colors}
      />

      <BotonEnviar
        texto="Enviar Reporte y Notificar"
        onPress={enviar}
        colors={colors}
      />
    </View>
  );
}