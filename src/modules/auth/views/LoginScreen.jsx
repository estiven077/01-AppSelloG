
// Archivo: app/(auth)/views/LoginScreen.jsx

import React, { useEffect } from 'react';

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

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useLogin } from '../hooks/useLogin';
import Field from '../components/Field';
import PasswordField from '../components/PasswordField';
import styles from '../styles/Login';

// COLORES FIJOS
const COLORS = {
  background: '#0F172A',
  card: '#1E293B',
  input: '#0B1120',
  border: '#334155',
  text: '#F8FAFC',
  secondary: '#C4B5FD',
  primary: '#7C3AED',
  placeholder: '#94A3B8',
};

export default function LoginScreen() {
  const { width, height } = useWindowDimensions();

  const { formik, error, toggleRemember, irARegistro } = useLogin();

  // DIMENSIONES RESPONSIVE
  const isSmallScreen = width < 380;
  const isTablet = width >= 768;

  const horizontalPadding = isSmallScreen ? 16 : 22;

  const headerHeight = Math.min(
    330,
    Math.max(240, height * 0.32)
  );

  // COLORES PARA LOS COMPONENTES
  const tema = {
    cardText: COLORS.text,
    cardSubtext: COLORS.secondary,
    inputBg: COLORS.input,
    inputBorder: COLORS.border,
    placeholder: COLORS.placeholder,
    primaryColor: COLORS.primary,
  };

  // MOSTRAR ERRORES
  useEffect(() => {
    if (error) {
      Alert.alert('No se pudo iniciar sesión', error);
    }
  }, [error]);

  // RECUPERAR CONTRASEÑA
  const handleForgotPassword = () => {
    Alert.alert(
      'Recuperar contraseña',
      'Aquí podrás recuperar tu contraseña cuando conectemos esta funcionalidad.'
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: COLORS.background },
      ]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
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
          {/* TARJETA PRINCIPAL */}
          <View
            style={[
              styles.mainCard,
              {
                backgroundColor: COLORS.card,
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
                { height: headerHeight },
              ]}
              imageStyle={styles.headerImage}
              resizeMode="cover"
            >
              <LinearGradient
                colors={[
                  'rgba(15,23,42,0.08)',
                  'rgba(15,23,42,0.48)',
                  'rgba(15,23,42,0.78)',
                  COLORS.card,
                ]}
                locations={[0, 0.48, 0.75, 1]}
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
                  backgroundColor: COLORS.card,
                },
              ]}
            >
              <Text
                style={[
                  styles.title,
                  { color: COLORS.text },
                ]}
              >
                Iniciar sesión
              </Text>

              <Text
                style={[
                  styles.description,
                  { color: COLORS.secondary },
                ]}
              >
                Ingresa tus datos para acceder a tu cuenta.
              </Text>

              {/* CORREO ELECTRÓNICO */}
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
                name="password"
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
                onForgotPress={handleForgotPassword}
              />

              {/* RECORDARME */}
              <TouchableOpacity
                style={styles.remember}
                onPress={toggleRemember}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    { borderColor: COLORS.border },
                    formik.values.remember && {
                      backgroundColor: COLORS.primary,
                      borderColor: COLORS.primary,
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
                    { color: COLORS.secondary },
                  ]}
                >
                  Recordarme en este dispositivo
                </Text>
              </TouchableOpacity>

              {/* BOTÓN DE INICIO DE SESIÓN */}
              <TouchableOpacity
                style={[
                  styles.loginButton,
                  { backgroundColor: COLORS.primary },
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
              <View
                style={[
                  styles.divider,
                  { backgroundColor: COLORS.border },
                ]}
              />

              {/* REGISTRO */}
              <View style={styles.footer}>
                <Text
                  style={[
                    styles.footerText,
                    { color: COLORS.secondary },
                  ]}
                >
                  ¿No tienes una cuenta?
                </Text>

                <TouchableOpacity onPress={irARegistro}>
                  <Text
                    style={[
                      styles.footerLink,
                      { color: COLORS.secondary },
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
