// Archivo: src/modules/profile/components/ProfileStats.jsx

import { View, Text } from 'react-native';

import { useTheme } from '@/shared/hooks/ThemeContext';

const DEFAULT_ITEMS = [
  { key: 'amigos', label: 'Amigos' },
  { key: 'seguidores', label: 'Seguidores' },
  { key: 'rescates', label: 'Rescates' },
];

/** Fila de contadores del perfil. `stats` es un objeto { amigos, seguidores, rescates }. */
export default function ProfileStats({ stats = {}, items = DEFAULT_ITEMS }) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 18,
        marginHorizontal: 16,
        marginTop: 18,
        paddingVertical: 14,
      }}
    >
      {items.map((item, index) => (
        <View
          key={item.key}
          style={{
            flex: 1,
            alignItems: 'center',
            borderLeftWidth: index === 0 ? 0 : 1,
            borderLeftColor: colors.border,
          }}
        >
          <Text style={{ color: colors.textLight, fontSize: 20, fontWeight: '800' }}>{stats[item.key] ?? 0}</Text>
          <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}
