// Archivo: src/modules/adoption/components/ApplicationForm.jsx

import { View, Text, TextInput, Switch, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Formik } from 'formik';

import { useTheme } from '@/shared/hooks/ThemeContext';
import { APPLICATION_INITIAL_VALUES, applicationSchema } from '../model/applicationSchema';

function Field({ label, error, children }) {
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ color: colors.textLight, fontWeight: '600', marginBottom: 6 }}>{label}</Text>
      {children}
      {!!error && <Text style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{error}</Text>}
    </View>
  );
}

/**
 * Formulario de solicitud de adopción.
 * `onSubmit(values)` recibe los campos listos para useCreateAdoptionApplication
 * (agrega Id_mascota con `petId`).
 */
export default function ApplicationForm({ petId, onSubmit, submitting = false, submitLabel = 'Enviar solicitud' }) {
  const { colors } = useTheme();

  const inputStyle = (hasError, multiline) => ({
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: hasError ? '#EF4444' : colors.border,
    borderRadius: 12,
    color: colors.textLight,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: multiline ? 90 : undefined,
    textAlignVertical: multiline ? 'top' : 'center',
  });

  return (
    <Formik
      initialValues={APPLICATION_INITIAL_VALUES}
      validationSchema={applicationSchema}
      onSubmit={(values) => onSubmit?.({ ...values, Id_mascota: petId })}
    >
      {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => (
        <View>
          <Field label="Preséntate" error={touched.Mensaje_presentacion && errors.Mensaje_presentacion}>
            <TextInput
              multiline
              value={values.Mensaje_presentacion}
              onChangeText={handleChange('Mensaje_presentacion')}
              onBlur={handleBlur('Mensaje_presentacion')}
              placeholder="¿Quién eres y por qué quieres adoptar?"
              placeholderTextColor={colors.textMuted}
              style={inputStyle(touched.Mensaje_presentacion && errors.Mensaje_presentacion, true)}
            />
          </Field>

          <Field label="Experiencia con mascotas" error={touched.Experiencia_mascotas && errors.Experiencia_mascotas}>
            <TextInput
              multiline
              value={values.Experiencia_mascotas}
              onChangeText={handleChange('Experiencia_mascotas')}
              onBlur={handleBlur('Experiencia_mascotas')}
              placeholder="Mascotas que has tenido o cuidado"
              placeholderTextColor={colors.textMuted}
              style={inputStyle(touched.Experiencia_mascotas && errors.Experiencia_mascotas, true)}
            />
          </Field>

          <Field label="Tiempo disponible" error={touched.Tiempo_disponible && errors.Tiempo_disponible}>
            <TextInput
              value={values.Tiempo_disponible}
              onChangeText={handleChange('Tiempo_disponible')}
              onBlur={handleBlur('Tiempo_disponible')}
              placeholder="Ej. 3 horas al día"
              placeholderTextColor={colors.textMuted}
              style={inputStyle(touched.Tiempo_disponible && errors.Tiempo_disponible, false)}
            />
          </Field>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <Text style={{ flex: 1, color: colors.textLight, marginRight: 12 }}>
              Me comprometo con los controles veterinarios
            </Text>
            <Switch
              value={Boolean(values.Compromiso_veterinario)}
              onValueChange={(value) => setFieldValue('Compromiso_veterinario', value)}
              trackColor={{ true: colors.activePurple }}
            />
          </View>

          <TouchableOpacity
            disabled={submitting}
            onPress={handleSubmit}
            activeOpacity={0.85}
            style={{
              backgroundColor: colors.activePurple,
              borderRadius: 14,
              paddingVertical: 14,
              alignItems: 'center',
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 15 }}>{submitLabel}</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </Formik>
  );
}
