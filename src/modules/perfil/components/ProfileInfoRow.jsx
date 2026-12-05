// Archivo: src/modules/profile/components/ProfileInfoRow.jsx

import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/shared/hooks/ThemeContext';

/** Fila de dato del perfil (correo, teléfono, documento...). No se dibuja si no hay valor. */
export default function ProfileInfoRow({ icon, label, value }) {
  const { colors } = useTheme();
  if (!value) return null;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          backgroundColor: `${colors.activePurple}1F`,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name={icon} size={18} color={colors.accent} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.textMuted, fontSize: 11 }}>{label}</Text>
        <Text style={{ color: colors.textLight, fontSize: 14, fontWeight: '600' }}>{value}</Text>
      </View>
    </View>
  );
}
