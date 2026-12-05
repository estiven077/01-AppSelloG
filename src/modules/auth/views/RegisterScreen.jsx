
// Archivo: src/modules/auth/views/RegisterScreen.jsx

import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Alert,
  useWindowDimensions,
} from 'react-native';

import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';

import { useFormik } from 'formik';
import * as Yup from 'yup';

import Field from '../components/Field';
import PasswordField from '../components/PasswordField';
import RoleCard from '../components/RoleCard';

import styles from '../styles/Register';

// VALIDACIONES

const validationSchema = Yup.object().shape({
  rol: Yup.string().required('Selecciona un rol'),

  tipoDocumento: Yup.string().when('rol', {
    is: 'usuario',
    then: (schema) => schema.required('Selecciona el tipo de documento'),
    otherwise: (schema) => schema.notRequired(),
  }),

  documento: Yup.string().when('rol', {
    is: 'usuario',
    then: (schema) =>
      schema
        .matches(/^[0-9]+$/, 'El documento solo debe contener números')
        .min(6, 'El documento debe tener mínimo 6 números')
        .required('El número de documento es obligatorio'),
    otherwise: (schema) => schema.notRequired(),
  }),

  nombre: Yup.string().when('rol', {
    is: 'usuario',
    then: (schema) =>
      schema
        .min(3, 'El nombre debe tener mínimo 3 caracteres')
        .required('El nombre de usuario es obligatorio'),
    otherwise: (schema) => schema.notRequired(),
  }),

  nombreFundacion: Yup.string().when('rol', {
    is: 'fundacion',
    then: (schema) =>
      schema
        .min(3, 'El nombre debe tener mínimo 3 caracteres')
        .required('El nombre de la fundación es obligatorio'),
    otherwise: (schema) => schema.notRequired(),
  }),

  representanteLegal: Yup.string().when('rol', {
    is: 'fundacion',
    then: (schema) =>
      schema
        .min(3, 'El nombre debe tener mínimo 3 caracteres')
        .required('El representante legal es obligatorio'),
    otherwise: (schema) => schema.notRequired(),
  }),

  telefono: Yup.string().when('rol', {
    is: 'fundacion',
    then: (schema) =>
      schema
        .matches(/^[0-9]+$/, 'El teléfono solo debe contener números')
        .min(7, 'El teléfono debe tener mínimo 7 números')
        .required('El teléfono de contacto es obligatorio'),
    otherwise: (schema) => schema.notRequired(),
  }),

  ciudadDireccion: Yup.string().when('rol', {
    is: 'fundacion',
    then: (schema) =>
      schema
        .min(3, 'Ingresa una ciudad o dirección válida')
        .required('La ciudad/dirección es obligatoria'),
    otherwise: (schema) => schema.notRequired(),
  }),

  email: Yup.string()
    .email('Correo electrónico inválido')
    .required('El correo electrónico es obligatorio'),

  password: Yup.string()
    .min(6, 'La contraseña debe tener mínimo 6 caracteres')
    .required('La contraseña es obligatoria'),

  confirmarPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
    .required('Confirma tu contraseña'),

  terminos: Yup.boolean().oneOf(
    [true],
    'Debes aceptar los términos y la política de privacidad'
  ),
});

// COMPONENTE REGISTER SCREEN

export default function RegisterScreen() {
  const router = useRouter();

  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // COLORES FIJOS

  const currentBg = '#0F172A';
  const cardBg = '#1E293B';
  const cardText = '#F8FAFC';
  const cardSubtext = '#C4B5FD';

  const inputBg = '#0B1120';
  const inputBorder = '#334155';

  const primaryColor = '#7C3AED';

  const tema = {
    cardText,
    cardSubtext,
    inputBg,
    inputBorder,
    placeholder: '#94A3B8',
    primaryColor,

    selectedBg: 'rgba(124, 58, 237, 0.18)',
    selectedBorder: '#C4B5FD',

    roleBg: '#0B1120',
    roleBorder: '#334155',
    roleIconBg: '#334155',
  };

  // DIMENSIONES RESPONSIVE

  const isSmallScreen = width < 380;
  const isTablet = width >= 768;

  const horizontalPadding = isSmallScreen ? 16 : 22;

  const headerHeight = Math.min(
    310,
    Math.max(220, height * 0.32)
  );

  // FORMULARIO

  const formik = useFormik({
    initialValues: {
      rol: '',
      tipoDocumento: '',
      documento: '',
      nombre: '',
      nombreFundacion: '',
      representanteLegal: '',
      telefono: '',
      ciudadDireccion: '',
      email: '',
      password: '',
      confirmarPassword: '',
      terminos: false,
    },

    validationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      try {
        // Aquí se conserva la lógica actual de registro.
        // Cuando conectes el hook de registro, se reemplaza
        // este bloque por la función correspondiente.

        console.log('Datos del registro:', values);

        const nombreRegistro =
          values.rol === 'fundacion'
            ? values.nombreFundacion
            : values.nombre;

        Alert.alert(
          'Registro exitoso',
          `¡Bienvenido/a ${nombreRegistro}!`,
          [
            {
              text: 'Iniciar sesión',
              onPress: () => router.replace('/login'),
            },
          ]
        );
      } catch (error) {
        Alert.alert(
          'Error en el registro',
          error.message || 'No se pudo completar el registro.'
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  // ESTADOS DEL FORMULARIO

  const cambiarRol = (value) => {
    formik.setValues({
      ...formik.values,
      rol: value,
      tipoDocumento: '',
      documento: '',
      nombre: '',
      nombreFundacion: '',
      representanteLegal: '',
      telefono: '',
      ciudadDireccion: '',
    });

    formik.setTouched({});
  };

  const esUsuario = formik.values.rol === 'usuario';
  const esFundacion = formik.values.rol === 'fundacion';

  const errorRol = formik.touched.rol && formik.errors.rol;

  const errorTipoDoc =
    formik.touched.tipoDocumento && formik.errors.tipoDocumento;

  const errorTerminos =
    formik.touched.terminos && formik.errors.terminos;

  const pickerItemColor = '#F8FAFC';

  // VISTA

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: currentBg }]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={currentBg}
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            {
              paddingHorizontal: isSmallScreen ? 10 : 16,
              paddingVertical: 12,
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          {/* TARJETA PRINCIPAL */}

          <View
            style={[
              styles.mainCard,
              {
                backgroundColor: cardBg,
                width: '100%',
                maxWidth: isTablet ? 680 : 620,
              },
            ]}
          >
            {/* ENCABEZADO CON IMAGEN */}

            <ImageBackground
              source={require('../../../../assets/perrito.png')}
              style={[
                styles.topHeader,
                {
                  height: headerHeight,
                },
              ]}
              imageStyle={styles.headerImage}
              resizeMode="cover"
            >
              <LinearGradient
                colors={[
                  'rgba(15, 23, 42, 0.10)',
                  'rgba(15, 23, 42, 0.55)',
                  'rgba(15, 23, 42, 0.85)',
                  cardBg,
                ]}
                locations={[0, 0.45, 0.75, 1]}
                style={styles.headerGradient}
              >
                <View style={styles.welcomeTextContainer}>
                  <Text
                    style={[
                      styles.welcomeTitle,
                      {
                        fontSize: isSmallScreen ? 27 : 32,
                      },
                    ]}
                  >
                    ¡Únete a nuestra comunidad!
                  </Text>

                  <Text style={styles.welcomeSubtitle}>
                    Cada registro nos acerca a encontrar un hogar
                    para quienes más lo necesitan.
                  </Text>
                </View>
              </LinearGradient>
            </ImageBackground>

            {/* FORMULARIO */}

            <View
              style={[
                styles.cardContainer,
                {
                  paddingHorizontal: horizontalPadding,
                },
              ]}
            >
              <Text
                style={[
                  styles.title,
                  { color: cardText },
                ]}
              >
                Crear cuenta
              </Text>

              <Text
                style={[
                  styles.description,
                  { color: cardSubtext },
                ]}
              >
                Completa tus datos y únete a Sello Guardián.
              </Text>

              {/* SELECCIÓN DE ROL */}

              <View style={styles.group}>
                <Text
                  style={[
                    styles.label,
                    { color: cardSubtext },
                  ]}
                >
                  ¿Cómo deseas participar?
                </Text>

                <View style={styles.roleRow}>
                  <RoleCard
                    tema={tema}
                    icon="paw-outline"
                    title="Usuario"
                    subtitle="Adoptar y reportar"
                    selected={esUsuario}
                    onPress={() => cambiarRol('usuario')}
                  />

                  <RoleCard
                    tema={tema}
                    icon="home-outline"
                    title="Fundación"
                    subtitle="Gestionar mascotas"
                    selected={esFundacion}
                    onPress={() => cambiarRol('fundacion')}
                  />
                </View>

                {errorRol && (
                  <Text style={styles.error}>
                    {formik.errors.rol}
                  </Text>
                )}
              </View>

              {/* CAMPOS DE USUARIO */}

              {esUsuario && (
                <>
                  <View style={styles.group}>
                    <Text
                      style={[
                        styles.label,
                        { color: cardSubtext },
                      ]}
                    >
                      Tipo de documento
                    </Text>

                    <View
                      style={[
                        styles.pickerContainer,
                        {
                          backgroundColor: inputBg,
                          borderColor: errorTipoDoc
                            ? '#EF4444'
                            : inputBorder,
                        },
                      ]}
                    >
                      <Ionicons
                        name="id-card-outline"
                        size={20}
                        color={cardSubtext}
                        style={styles.pickerIcon}
                      />

                      <Picker
                        selectedValue={formik.values.tipoDocumento}
                        onValueChange={(value) =>
                          formik.setFieldValue('tipoDocumento', value)
                        }
                        onBlur={() =>
                          formik.setFieldTouched('tipoDocumento', true)
                        }
                        style={[
                          styles.picker,
                          {
                            color: cardText,
                            backgroundColor: inputBg,
                          },
                        ]}
                        dropdownIconColor={cardSubtext}
                      >
                        <Picker.Item
                          label="Seleccionar tipo"
                          value=""
                          color="#94A3B8"
                        />

                        <Picker.Item
                          label="Cédula de ciudadanía"
                          value="cedula_ciudadania"
                          color={pickerItemColor}
                        />

                        <Picker.Item
                          label="Cédula de extranjería"
                          value="cedula_extranjeria"
                          color={pickerItemColor}
                        />

                        <Picker.Item
                          label="PEP"
                          value="pep"
                          color={pickerItemColor}
                        />

                        <Picker.Item
                          label="Permiso por Protección Temporal"
                          value="ppt"
                          color={pickerItemColor}
                        />
                      </Picker>
                    </View>

                    {errorTipoDoc && (
                      <Text style={styles.error}>
                        {formik.errors.tipoDocumento}
                      </Text>
                    )}
                  </View>

                  <Field
                    formik={formik}
                    tema={tema}
                    name="documento"
                    label="Número de documento"
                    icon="keypad-outline"
                    placeholder="Ingresa tu número de documento"
                    keyboardType="numeric"
                    maxLength={15}
                  />

                  <Field
                    formik={formik}
                    tema={tema}
                    name="nombre"
                    label="Nombre de usuario"
                    icon="person-outline"
                    placeholder="Nombre y apellidos"
                    autoCapitalize="words"
                  />
                </>
              )}

              {/* CAMPOS DE FUNDACIÓN */}

              {esFundacion && (
                <>
                  <Field
                    formik={formik}
                    tema={tema}
                    name="nombreFundacion"
                    label="Nombre de la fundación"
                    icon="business-outline"
                    placeholder="Nombre de la fundación"
                    autoCapitalize="words"
                  />

                  <Field
                    formik={formik}
                    tema={tema}
                    name="representanteLegal"
                    label="Representante legal"
                    icon="person-outline"
                    placeholder="Nombre del representante legal"
                    autoCapitalize="words"
                  />

                  <Field
                    formik={formik}
                    tema={tema}
                    name="telefono"
                    label="Teléfono de contacto"
                    icon="call-outline"
                    placeholder="Número de teléfono"
                    keyboardType="phone-pad"
                    maxLength={15}
                  />

                  <Field
                    formik={formik}
                    tema={tema}
                    name="ciudadDireccion"
                    label="Ciudad / Dirección"
                    icon="location-outline"
                    placeholder="Ciudad y dirección"
                    autoCapitalize="words"
                  />
                </>
              )}

              {/* CAMPOS COMUNES */}

              <Field
                formik={formik}
                tema={tema}
                name="email"
                label="Correo electrónico"
                icon="mail-outline"
                placeholder="Ingresa tu correo"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <PasswordField
                formik={formik}
                tema={tema}
                name="password"
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
              />

              <PasswordField
                formik={formik}
                tema={tema}
                name="confirmarPassword"
                label="Confirmar contraseña"
                placeholder="Repite tu contraseña"
              />

              {/* TÉRMINOS Y CONDICIONES */}

              <TouchableOpacity
                style={styles.remember}
                onPress={() => {
                  formik.setFieldValue(
                    'terminos',
                    !formik.values.terminos
                  );

                  formik.setFieldTouched('terminos', true, false);
                }}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      borderColor: errorTerminos
                        ? '#EF4444'
                        : inputBorder,
                    },
                    formik.values.terminos && {
                      backgroundColor: primaryColor,
                      borderColor: primaryColor,
                    },
                  ]}
                >
                  {formik.values.terminos && (
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color="#FFFFFF"
                    />
                  )}
                </View>

                <Text
                  style={[
                    styles.rememberText,
                    { color: cardSubtext },
                  ]}
                >
                  Acepto los{' '}
                  <Text
                    style={{
                      color: primaryColor,
                      fontWeight: '600',
                    }}
                  >
                    términos de servicio
                  </Text>
                  {' '}y la{' '}
                  <Text
                    style={{
                      color: primaryColor,
                      fontWeight: '600',
                    }}
                  >
                    política de privacidad
                  </Text>
                  .
                </Text>
              </TouchableOpacity>

              {errorTerminos && (
                <Text style={styles.error}>
                  {formik.errors.terminos}
                </Text>
              )}

              {/* BOTÓN CREAR CUENTA */}

              <TouchableOpacity
                style={[
                  styles.registerButton,
                  { backgroundColor: primaryColor },
                  formik.isSubmitting && styles.disabledButton,
                ]}
                onPress={formik.handleSubmit}
                activeOpacity={0.85}
                disabled={formik.isSubmitting}
              >
                <Text style={styles.registerButtonText}>
                  {formik.isSubmitting
                    ? 'Registrando...'
                    : 'Crear cuenta'}
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={21}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* SEPARADOR */}

              <View
                style={[
                  styles.divider,
                  { backgroundColor: '#334155' },
                ]}
              />

              {/* FOOTER */}

              <View style={styles.footer}>
                <Text
                  style={[
                    styles.footerText,
                    { color: cardSubtext },
                  ]}
                >
                  ¿Ya tienes una cuenta?
                </Text>

                <TouchableOpacity
                  onPress={() => router.push('/login')}
                >
                  <Text
                    style={[
                      styles.footerLink,
                      { color: '#C4B5FD' },
                    ]}
                  >
                    Inicia sesión
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
