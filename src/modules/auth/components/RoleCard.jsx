// COMPONENTE del módulo auth: tarjeta para elegir el rol (Usuario / Fundación) en el registro.
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/RoleCard';

export default function RoleCard({ tema, icon, title, subtitle, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[
        styles.roleCard,
        {
          backgroundColor: tema.isDark ? '#172033' : '#F9FAFB',
          borderColor: tema.inputBorder,
        },
        selected && {
          backgroundColor: tema.isDark ? 'rgba(139, 92, 246, 0.15)' : '#EDE9FE',
          borderColor: tema.primaryColor,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons
        name={icon}
        size={28}
        color={selected ? tema.primaryColor : tema.cardSubtext}
      />
      <Text
        style={[
          styles.roleTitle,
          { color: tema.cardSubtext },
          selected && { color: tema.cardText },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.roleSubtitle,
          { color: tema.isDark ? '#94a3b8' : '#9CA3AF' },
        ]}
      >
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
}
