// Archivo: src/modules/adoption/components/FilterChip.jsx

import { Text, TouchableOpacity } from 'react-native';

import { useTheme } from '@/shared/hooks/ThemeContext';

/** Chip seleccionable (categoría, tamaño, edad, sexo). */
export default function FilterChip({ label, active = false, onPress }) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: active ? colors.activePurple : colors.border,
        backgroundColor: active ? colors.activePurple : colors.surface,
      }}
    >
      <Text style={{ color: active ? '#FFFFFF' : colors.textMuted, fontWeight: '600', fontSize: 13 }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
