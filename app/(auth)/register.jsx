// Archivo: app/(auth)/register.jsx


import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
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

import { useTheme } from '../../context/ThemeContext';
import styles from '../../styles/auth/Registrer';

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


// CAMPO REUTILIZABLE

function Field({
  formik,
  tema,
  name,
  label,
  icon,
  placeholder,
  ...inputProps
}) {
  const [focused, setFocused] = useState(false);

  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: tema.cardSubtext }]}>
        {label}
      </Text>

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: tema.inputBg,
            borderColor: hasError
              ? '#EF4444'
              : focused
                ? tema.primaryColor
                : tema.inputBorder,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color={focused ? tema.primaryColor : tema.cardSubtext}
          style={styles.inputIcon}
        />

        <TextInput
          style={[styles.inputWithIcon, { color: tema.cardText }]}
          placeholder={placeholder}
          placeholderTextColor={tema.placeholder}
          value={formik.values[name]}
          onChangeText={formik.handleChange(name)}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            formik.setFieldTouched(name, true);
          }}
          {...inputProps}
        />
      </View>

      {hasError && (
        <Text style={styles.error}>{formik.errors[name]}</Text>
      )}
    </View>
  );
}

// ======================================================
// CAMPO DE CONTRASEÑA
// ======================================================

function PasswordField({
  formik,
  tema,
  name,
  label,
  placeholder,
}) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: tema.cardSubtext }]}>
        {label}
      </Text>

      <View
        style={[
          styles.passwordContainer,
          {
            backgroundColor: tema.inputBg,
            borderColor: hasError
              ? '#EF4444'
              : focused
                ? tema.primaryColor
                : tema.inputBorder,
          },
        ]}
      >
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color={focused ? tema.primaryColor : tema.cardSubtext}
        />

        <TextInput
          style={[styles.passwordInput, { color: tema.cardText }]}
          placeholder={placeholder}
          placeholderTextColor={tema.placeholder}
          value={formik.values[name]}
          onChangeText={formik.handleChange(name)}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            formik.setFieldTouched(name, true);
          }}
          secureTextEntry={!visible}
          autoCapitalize="none"
        />

        <TouchableOpacity onPress={() => setVisible(!visible)}>
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={tema.cardSubtext}
          />
        </TouchableOpacity>
      </View>

      {hasError && (
        <Text style={styles.error}>{formik.errors[name]}</Text>
      )}
    </View>
  );
}

// ======================================================
// TARJETAS DE ROLES
// ======================================================

function RoleCard({
  tema,
  icon,
  title,
  tag,
  subtitle,
  selected,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.roleCard,
        {
          backgroundColor: selected ? tema.selectedBg : tema.roleBg,
          borderColor: selected ? tema.selectedBorder : tema.roleBorder,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View
        style={[
          styles.roleIcon,
          {
            backgroundColor: selected
              ? tema.primaryColor
              : tema.roleIconBg,
          },
        ]}
      >
        <Ionicons name={icon} size={23} color="#FFFFFF" />
      </View>

      <View style={styles.roleInfo}>
        <View style={styles.roleHeading}>
          <Text style={[styles.roleTitle, { color: tema.cardText }]}>
            {title}
          </Text>

          <View style={styles.roleTag}>
            <Text style={styles.roleTagText}>{tag}</Text>
          </View>
        </View>

        <Text style={[styles.roleSubtitle, { color: tema.cardSubtext }]}>
          {subtitle}
        </Text>
      </View>

      <Ionicons
        name={selected ? 'checkmark-circle' : 'ellipse-outline'}
        size={19}
        color={selected ? '#B9A4FF' : '#92899F'}
      />
    </TouchableOpacity>
  );
}

// ======================================================
// COMPONENTE REGISTER
// ======================================================

export default function Register() {
  const router = useRouter();
  const { theme, colors } = useTheme();

  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isDark = theme === 'dark';

  // RESPONSIVE
  const isSmallScreen = width < 360;
  const isTablet = width >= 768;

  const horizontalPadding = isSmallScreen ? 15 : 20;

  const headerHeight = Math.min(
    310,
    Math.max(205, height * 0.36)
  );

  const primaryColor = colors.activePurple || '#7045F5';

  // COLORES
  const currentBg = isDark ? '#111016' : '#F1F0F8';
  const cardBg = isDark ? '#17151F' : '#FFFFFF';
  const cardText = isDark ? '#F8FAFC' : '#1E1B4B';
  const cardSubtext = isDark ? '#D1CEDB' : '#6B7280';

  const inputBg = isDark ? '#211F29' : '#F9FAFB';
  const inputBorder = isDark ? '#393543' : '#E5E7EB';

  const tema = {
    isDark,
    cardText,
    cardSubtext,
    inputBg,
    inputBorder,
    placeholder: isDark ? '#827C8E' : '#9CA3AF',
    primaryColor,

    selectedBg: isDark
      ? 'rgba(112, 69, 245, 0.17)'
      : '#EDE9FE',

    selectedBorder: isDark ? '#C4B5FD' : '#A78BFA',

    roleBg: isDark ? '#211F29' : '#F9FAFB',
    roleBorder: isDark ? '#393543' : '#E5E7EB',
    roleIconBg: isDark ? '#302D39' : '#9CA3AF',
  };

  // PASOS
  const [paso, setPaso] = useState(1);

  // DATOS POR ROL
  const [datosPorRol, setDatosPorRol] = useState({
    usuario: {
      tipoDocumento: '',
      documento: '',
      nombre: '',
      email: '',
      password: '',
      confirmarPassword: '',
      terminos: false,
    },

    fundacion: {
      nombreFundacion: '',
      representanteLegal: '',
      telefono: '',
      ciudadDireccion: '',
      email: '',
      password: '',
      confirmarPassword: '',
      terminos: false,
    },
  });

  // FORMIK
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

    onSubmit: (values) => {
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
    },
  });

  const esUsuario = formik.values.rol === 'usuario';
  const esFundacion = formik.values.rol === 'fundacion';

  const errorRol = formik.touched.rol && formik.errors.rol;

  const errorTipoDoc =
    formik.touched.tipoDocumento && formik.errors.tipoDocumento;

  const errorTerminos =
    formik.touched.terminos && formik.errors.terminos;

  const pickerItemColor =
    Platform.OS === 'android' ? '#1E1B4B' : cardText;

  // CAMBIAR ROL
  const cambiarRol = (value) => {
    const rolActual = formik.values.rol;
    const nuevoRol = rolActual === value ? '' : value;

    const borradoresActualizados = {
      ...datosPorRol,

      ...(rolActual
        ? {
            [rolActual]: {
              ...datosPorRol[rolActual],
              ...formik.values,
            },
          }
        : {}),
    };

    setDatosPorRol(borradoresActualizados);

    const datosDestino = nuevoRol
      ? borradoresActualizados[nuevoRol]
      : {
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
        };

    formik.setValues({
      ...formik.values,
      rol: nuevoRol,
      ...datosDestino,
    });

    formik.setTouched({});
    setPaso(1);
  };

  // CONTINUAR
  const continuar = () => {
    if (!formik.values.rol) {
      formik.setFieldTouched('rol', true);
      return;
    }

    setPaso(2);
    formik.setTouched({});
  };

  // VOLVER
  const volver = () => {
    setPaso(1);
    formik.setTouched({});
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: currentBg }]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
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
              paddingHorizontal: isSmallScreen ? 8 : 14,
              paddingTop: 10,
              paddingBottom: Math.max(insets.bottom, 10),
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.mainCard,
              {
                backgroundColor: cardBg,
                width: '100%',
                maxWidth: isTablet ? 540 : 520,
                minHeight: Math.max(
                  0,
                  height - insets.top - insets.bottom - 20
                ),
              },
            ]}
          >
            {/* ENCABEZADO CON FOTOGRAFÍA */}

            <ImageBackground
              source={require('../../assets/perrito.png')}
              style={[
                styles.topHeader,
                {
                  height: headerHeight,
                  paddingHorizontal: horizontalPadding,
                },
              ]}
              imageStyle={styles.headerImage}
              resizeMode="cover"
            >
              <LinearGradient
                colors={[
                  'rgba(10, 12, 18, 0.15)',
                  'rgba(15, 17, 25, 0.60)',
                  cardBg,
                ]}
                locations={[0, 0.55, 1]}
                style={styles.headerGradient}
              />

              {/* LOGO Y PASO */}

              <View style={styles.headerTop}>
                

                <View style={styles.stepBadge}>
                  <Text style={styles.stepText}>
                    Paso {paso} de 2
                  </Text>
                </View>
              </View>

              {/* TEXTO DE BIENVENIDA */}

              <View style={styles.welcomeTextContainer}>
                <Text
                  style={[
                    styles.welcomeTitle,
                    {
                      fontSize: isSmallScreen ? 23 : isTablet ? 30 : 27,
                    },
                  ]}
                >
                  {esFundacion
                    ? 'Únete a la causa.'
                    : 'Únete a nuestra comunidad.'}
                </Text>

                <Text style={styles.welcomeSubtitle}>
                  Cada registro nos acerca a encontrar un hogar para quienes más lo necesitan.
                </Text>
              </View>
            </ImageBackground>

            {/* CONTENIDO DEL FORMULARIO */}

            <View
              style={[
                styles.cardContainer,
                {
                  paddingHorizontal: horizontalPadding,
                },
              ]}
            >
              {/* PASO 1 */}

              {paso === 1 && (
                <>
                  <Text style={[styles.title, { color: cardText }]}>
                    Crear cuenta
                  </Text>

                  <Text style={[styles.description, { color: cardSubtext }]}>
                    Elige cómo quieres participar para adaptar tu registro.
                  </Text>

                  <View style={styles.roleList}>
                    <RoleCard
                      tema={tema}
                      icon="paw"
                      title="Usuario"
                      tag="Adoptar y reportar"
                      subtitle="Explora mascotas en adopción, guarda favoritas y reporta animales que necesiten ayuda."
                      selected={esUsuario}
                      onPress={() => cambiarRol('usuario')}
                    />

                    <RoleCard
                      tema={tema}
                      icon="business"
                      title="Fundación"
                      tag="Gestionar mascotas"
                      subtitle="Publica perfiles de rescate, administra solicitudes de adopción y coordina hogares."
                      selected={esFundacion}
                      onPress={() => cambiarRol('fundacion')}
                    />
                  </View>

                  {errorRol && (
                    <Text style={styles.error}>
                      {formik.errors.rol}
                    </Text>
                  )}

                  <TouchableOpacity
                    style={[
                      styles.continueButton,
                      { backgroundColor: primaryColor },
                    ]}
                    onPress={continuar}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.continueButtonText}>
                      Continuar como {esFundacion ? 'Fundación' : 'Usuario'}
                    </Text>

                    <Ionicons
                      name="arrow-forward"
                      size={19}
                      color="#FFFFFF"
                    />
                  </TouchableOpacity>

                  <Text style={[styles.helperText, { color: cardSubtext }]}>
                    Podrás completar los datos de tu perfil en el siguiente paso.
                  </Text>
                </>
              )}

              {/* PASO 2 */}

              {paso === 2 && (
                <>
                  <TouchableOpacity
                    onPress={volver}
                    style={styles.backButton}
                  >
                    <Ionicons
                      name="arrow-back"
                      size={17}
                      color={primaryColor}
                    />

                    <Text
                      style={[
                        styles.backButtonText,
                        { color: primaryColor },
                      ]}
                    >
                      Volver a elegir tipo de cuenta
                    </Text>
                  </TouchableOpacity>

                  <Text style={[styles.title, { color: cardText }]}>
                    {esFundacion ? 'Registrar fundación' : 'Tus datos'}
                  </Text>

                  <Text style={[styles.description, { color: cardSubtext }]}>
                    Completa la información para crear tu cuenta.
                  </Text>

                  {/* CAMPOS DE USUARIO */}

                  {esUsuario && (
                    <>
                      <View style={styles.group}>
                        <Text style={[styles.label, { color: cardSubtext }]}>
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
                            style={[styles.picker, { color: cardText }]}
                            dropdownIconColor={primaryColor}
                          >
                            <Picker.Item
                              label="Seleccionar tipo"
                              value=""
                              color="#6B7280"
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
                        placeholder="Ingresar número de documento"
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
                        placeholder="Ej: Huellitas"
                        autoCapitalize="words"
                      />

                      <Field
                        formik={formik}
                        tema={tema}
                        name="representanteLegal"
                        label="Representante legal"
                        icon="person-outline"
                        placeholder="Nombre y apellido del representante legal"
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
                    icon="at-outline"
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
                    placeholder="Ingresar contraseña"
                  />

                  <PasswordField
                    formik={formik}
                    tema={tema}
                    name="confirmarPassword"
                    label="Confirmar contraseña"
                    placeholder="Repetir contraseña"
                  />

                  {/* TÉRMINOS Y CONDICIONES */}

                  <TouchableOpacity
                    style={styles.termsRow}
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
                        { borderColor: inputBorder },

                        formik.values.terminos && {
                          backgroundColor: primaryColor,
                          borderColor: primaryColor,
                        },

                        errorTerminos && styles.inputError,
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

                    <Text style={[styles.termsText, { color: cardSubtext }]}>
                      Acepto los{' '}
                      <Text style={{ color: primaryColor, fontWeight: '600' }}>
                        términos de servicio
                      </Text>
                      {' '}y la{' '}
                      <Text style={{ color: primaryColor, fontWeight: '600' }}>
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
                      styles.continueButton,
                      { backgroundColor: primaryColor },
                    ]}
                    onPress={formik.handleSubmit}
                    activeOpacity={0.85}
                    disabled={formik.isSubmitting}
                  >
                    <Text style={styles.continueButtonText}>
                      Crear cuenta
                    </Text>

                    <Ionicons name="paw" size={19} color="#FFFFFF" />
                  </TouchableOpacity>
                </>
              )}

              {/* FOOTER */}

              <View
                style={[
                  styles.divider,
                  {
                    backgroundColor: isDark ? '#393543' : '#E5E7EB',
                  },
                ]}
              />

              <View style={styles.footer}>
                <Text style={[styles.footerText, { color: cardSubtext }]}>
                  ¿Ya tienes una cuenta?
                </Text>

                <TouchableOpacity onPress={() => router.push('/login')}>
                  <Text
                    style={[styles.footerLink, { color: primaryColor }]}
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
