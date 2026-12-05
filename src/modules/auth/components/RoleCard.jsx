// Archivo: src/modules/auth/components/RoleCard.jsx

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/Register';

export default function RoleCard({
  tema,
  icon,
  title,
  tag,
  subtitle,
  selected,
  onPress,
}) {
  const cardBackgroundColor = selected
    ? tema?.selectedBg || 'rgba(124, 58, 237, 0.22)'
    : tema?.roleBg || '#0B1120';

  const cardBorderColor = selected
    ? tema?.selectedBorder || '#C4B5FD'
    : tema?.roleBorder || '#334155';

  // Contraste garantizado para el título al seleccionar
  const titleColor = selected
    ? '#FFFFFF'
    : tema?.cardText || '#F8FAFC';

  const subtitleColor = selected
    ? '#E2E8F0'
    : tema?.cardSubtext || '#C4B5FD';

  return (
    <TouchableOpacity
      style={[
        styles.roleCard,
        {
          backgroundColor: cardBackgroundColor,
          borderColor: cardBorderColor,
        },
        selected && styles.selectedRole,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.roleIcon,
          {
            backgroundColor: selected
              ? tema?.primaryColor || '#7C3AED'
              : tema?.roleIconBg || '#334155',
          },
        ]}
      >
        <Ionicons name={icon} size={20} color="#FFFFFF" />
      </View>

      <View style={styles.roleInfo}>
        <View style={styles.roleHeading}>
          <Text
            style={[
              styles.roleTitle,
              { color: titleColor },
              selected && styles.selectedRoleTitle,
            ]}
          >
            {title}
          </Text>

          {tag && (
            <View style={styles.roleTag}>
              <Text style={styles.roleTagText}>{tag}</Text>
            </View>
          )}
        </View>

        <Text
          style={[
            styles.roleSubtitle,
            { color: subtitleColor },
          ]}
        >
          {subtitle}
        </Text>
      </View>

      <View
        style={[
          styles.radioOuter,
          {
            borderColor: selected
              ? tema?.primaryColor || '#7C3AED'
              : '#64748B',
            backgroundColor: selected
              ? tema?.primaryColor || '#7C3AED'
              : 'transparent',
          },
        ]}
      >
        {selected && (
          <Ionicons name="checkmark" size={13} color="#FFFFFF" />
        )}
      </View>
    </TouchableOpacity>
  );
}