// Archivo: src/modules/profile/components/ProfileAvatar.jsx

import { View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/shared/hooks/ThemeContext';

/** Avatar circular; con `onEditPress` muestra el botón de cámara. */
export default function ProfileAvatar({ uri, size = 96, onEditPress }) {
  const { colors } = useTheme();

  return (
    <View style={{ width: size, height: size }}>
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 3, borderColor: colors.activePurple }}
        />
      ) : (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.surface,
            borderWidth: 3,
            borderColor: colors.activePurple,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="person" size={size * 0.45} color={colors.textMuted} />
        </View>
      )}

      {onEditPress && (
        <TouchableOpacity
          onPress={onEditPress}
          style={{
            position: 'absolute',
            right: -2,
            bottom: -2,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: colors.activePurple,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
            borderColor: colors.background,
          }}
        >
          <Ionicons name="camera" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}
