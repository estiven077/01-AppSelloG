// Archivo: app/(auth)/login.jsx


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

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import styles from '../../styles/auth/Login';

// VALIDACIÓN

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Correo electrónico inválido')
    .required('El correo electrónico es obligatorio'),

  password: Yup.string()
    .min(6, 'La contraseña debe tener mínimo 6 caracteres')
    .required('La contraseña es obligatoria'),
});

// CAMPO DE TEXTO

function Field({ formik, tema, name, label, icon, placeholder, ...props }) {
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
          size={22}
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
          {...props}
        />
      </View>

      {hasError && (
        <Text style={styles.error}>{formik.errors[name]}</Text>
      )}
    </View>
  );
}

// CAMPO DE CONTRASEÑA

function PasswordField({ formik, tema, onForgotPress }) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  const hasError =
    formik.touched.password && formik.errors.password;

  return (
    <View style={styles.group}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, { color: tema.cardSubtext }]}>
          Contraseña
        </Text>

        <TouchableOpacity onPress={onForgotPress}>
          <Text style={[styles.forgot, { color: tema.primaryColor }]}>
            ¿Olvidaste tu contraseña?
          </Text>
        </TouchableOpacity>
      </View>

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
          size={22}
          color={focused ? tema.primaryColor : tema.cardSubtext}
        />

        <TextInput
          style={[styles.passwordInput, { color: tema.cardText }]}
          placeholder="Ingresa tu contraseña"
          placeholderTextColor={tema.placeholder}
          value={formik.values.password}
          onChangeText={formik.handleChange('password')}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            formik.setFieldTouched('password', true);
          }}
          secureTextEntry={!visible}
          autoCapitalize="none"
        />

        <TouchableOpacity onPress={() => setVisible(!visible)}>
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={22}
            color={tema.cardSubtext}
          />
        </TouchableOpacity>
      </View>

      {hasError && (
        <Text style={styles.error}>{formik.errors.password}</Text>
      )}
    </View>
  );
}

// INICIO DE SESIÓN

export default function Login() {
  const router = useRouter();
  const { colors } = useTheme();
  const { login } = useAuth();

  const { width, height } = useWindowDimensions();

  // COLORES CLAROS
  // Se mantiene el fondo claro para evitar el fondo negro.

  const currentBg = '#EAE8F0';
  const cardBg = '#FFFFFF';
  const cardText = '#211D2E';
  const cardSubtext = '#777083';

  const inputBg = '#F6F4F9';
  const inputBorder = '#E4DFEA';

  const primaryColor = colors.activePurple || '#9135E8';

  const tema = {
    cardText,
    cardSubtext,
    inputBg,
    inputBorder,
    placeholder: '#898395',
    primaryColor,
  };

  // DIMENSIONES RESPONSIVE

  const isSmallScreen = width < 380;
  const isTablet = width >= 768;

  const horizontalPadding = isSmallScreen ? 16 : 22;

  const headerHeight = Math.min(
    330,
    Math.max(240, height * 0.32)
  );

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false,
    },

    validationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      try {
        await login(values.email, values.password);

        router.replace('/(tabs)/Home');
      } catch (error) {
        Alert.alert(
          'No se pudo iniciar sesión',
          error.message || 'Verifica tus datos e inténtalo nuevamente.'
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleForgotPassword = () => {
    Alert.alert(
      'Recuperar contraseña',
      'Aquí podrás recuperar tu contraseña cuando conectemos esta funcionalidad.'
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: currentBg }]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="dark-content"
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
        >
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
              source={require('../../assets/perrito.png')}
              style={[
                styles.topHeader,
                { height: headerHeight },
              ]}
              imageStyle={styles.headerImage}
              resizeMode="cover"
            >
              <LinearGradient
                colors={[
                  'rgba(20,17,27,0.08)',
                  'rgba(20,17,27,0.48)',
                  'rgba(20,17,27,0.78)',
                  cardBg,
                ]}
                locations={[0, 0.48, 0.75, 1]}
                style={styles.headerGradient}
              >
                <View style={styles.welcomeTextContainer}>
                  <Text
                    style={[
                      styles.welcomeTitle,
                      { fontSize: isSmallScreen ? 27 : 32 },
                    ]}
                  >
                    ¡Qué bueno verte!
                  </Text>

                  <Text style={styles.welcomeSubtitle}>
                    Inicia sesión y continúa ayudando a quienes más lo necesitan.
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
                Iniciar sesión
              </Text>

              <Text
                style={[
                  styles.description,
                  { color: cardSubtext },
                ]}
              >
                Ingresa tus datos para acceder a tu cuenta.
              </Text>

              {/* CORREO */}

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

              {/* CONTRASEÑA */}

              <PasswordField
                formik={formik}
                tema={tema}
                onForgotPress={handleForgotPassword}
              />

              {/* RECORDARME */}

              <TouchableOpacity
                style={styles.remember}
                onPress={() =>
                  formik.setFieldValue(
                    'remember',
                    !formik.values.remember
                  )
                }
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    { borderColor: inputBorder },
                    formik.values.remember && {
                      backgroundColor: primaryColor,
                      borderColor: primaryColor,
                    },
                  ]}
                >
                  {formik.values.remember && (
                    <Ionicons
                      name="checkmark"
                      size={15}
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
                  Recordarme en este dispositivo
                </Text>
              </TouchableOpacity>

              {/* BOTÓN */}

              <TouchableOpacity
                style={[
                  styles.loginButton,
                  { backgroundColor: primaryColor },
                  formik.isSubmitting && styles.disabledButton,
                ]}
                onPress={formik.handleSubmit}
                activeOpacity={0.85}
                disabled={formik.isSubmitting}
              >
                <Text style={styles.loginButtonText}>
                  {formik.isSubmitting
                    ? 'Ingresando...'
                    : 'Iniciar sesión'}
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={21}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* SEPARADOR */}

              <View style={styles.divider} />

              {/* REGISTRO */}

              <View style={styles.footer}>
                <Text
                  style={[
                    styles.footerText,
                    { color: cardSubtext },
                  ]}
                >
                  ¿No tienes una cuenta?
                </Text>

                <TouchableOpacity
                  onPress={() => router.push('/register')}
                >
                  <Text
                    style={[
                      styles.footerLink,
                      { color: primaryColor },
                    ]}
                  >
                    Regístrate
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