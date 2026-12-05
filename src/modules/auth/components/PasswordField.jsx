// COMPONENTE del módulo auth: campo de contraseña con botón de ojo.
// Si recibe onForgotPress muestra el enlace "¿Olvidaste tu contraseña?" (solo en login).
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/Fields';

export default function PasswordField({ formik, tema, name, label, placeholder, onForgotPress }) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.group}>
      {onForgotPress ? (
        <View style={styles.labelRow}>
          <Text style={[styles.label, { color: tema.cardSubtext }]}>{label}</Text>
          <TouchableOpacity onPress={onForgotPress}>
            <Text style={[styles.forgot, { color: tema.primaryColor }]}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={[styles.label, { color: tema.cardSubtext }]}>{label}</Text>
      )}

      <View
        style={[
          styles.passwordContainer,
          {
            backgroundColor: tema.inputBg,
            borderColor: focused ? tema.primaryColor : tema.inputBorder,
          },
          hasError && styles.inputError,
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
          placeholderTextColor={tema.cardSubtext}
          value={formik.values[name]}
          onChangeText={formik.handleChange(name)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            formik.handleBlur(name)(e);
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

      {hasError && <Text style={styles.error}>{formik.errors[name]}</Text>}
    </View>
  );
}
