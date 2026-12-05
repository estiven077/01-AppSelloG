// COMPONENTE del módulo auth: campo de texto con ícono (login y registro).
// El ícono y el borde se vuelven morados cuando el campo tiene el foco.
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/Fields';

export default function Field({ formik, tema, name, label, icon, placeholder, ...inputProps }) {
  const [focused, setFocused] = useState(false);
  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: tema.cardSubtext }]}>{label}</Text>

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: tema.inputBg,
            borderColor: focused ? tema.primaryColor : tema.inputBorder,
          },
          hasError && styles.inputError,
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
          placeholderTextColor={tema.cardSubtext}
          value={formik.values[name]}
          onChangeText={formik.handleChange(name)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            formik.handleBlur(name)(e);
          }}
          {...inputProps}
        />
      </View>

      {hasError && <Text style={styles.error}>{formik.errors[name]}</Text>}
    </View>
  );
}
