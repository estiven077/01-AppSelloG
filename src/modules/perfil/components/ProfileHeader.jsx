// Archivo: src/modules/profile/components/ProfileHeader.jsx

import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/shared/hooks/ThemeContext';
import ProfileAvatar from './ProfileAvatar';

const ROLE_LABELS = {
  usuario: 'Usuario',
  civil: 'Usuario',
  fundacion: 'Fundación',
  admin: 'Administrador',
};

/** Cabecera del perfil: avatar, nombre, rol, ciudad y descripción. */
export default function ProfileHeader({ nombre, rol, ciudad, descripcion, fotoPerfil, onEditPhotoPress }) {
  const { colors } = useTheme();

  return (
    <View style={{ alignItems: 'center', paddingHorizontal: 24, paddingTop: 20, gap: 8 }}>
      <ProfileAvatar uri={fotoPerfil} onEditPress={onEditPhotoPress} />

      <Text style={{ color: colors.textLight, fontSize: 22, fontWeight: '800', marginTop: 6 }}>
        {nombre}
      </Text>

      {!!rol && (
        <View
          style={{
            backgroundColor: `${colors.activePurple}26`,
            borderRadius: 999,
            paddingHorizontal: 12,
            paddingVertical: 4,
          }}
        >
          <Text style={{ color: colors.accent, fontSize: 12, fontWeight: '700' }}>
            {ROLE_LABELS[rol] ?? rol}
          </Text>
        </View>
      )}

      {!!ciudad && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>{ciudad}</Text>
        </View>
      )}

      {!!descripcion && (
        <Text style={{ color: colors.textMuted, fontSize: 13, textAlign: 'center', lineHeight: 19 }}>
          {descripcion}
        </Text>
      )}
    </View>
  );
}
