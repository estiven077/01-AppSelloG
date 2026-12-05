// Archivo: src/modules/adoption/components/AdoptionPetCard.jsx

import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/shared/hooks/ThemeContext';

const STATUS_COLORS = {
  Urgente: '#EF4444',
  Nuevo: '#10B981',
  'En Adopción': '#A855F7',
};

/** Tarjeta del catálogo de adopción (forma de model/pets.js). */
export default function AdoptionPetCard({ pet, onPress }) {
  const { colors } = useTheme();
  const statusColor = STATUS_COLORS[pet.status] ?? colors.activePurple;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(pet)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <Image source={{ uri: pet.image }} style={styles.image} />

      <View style={[styles.status, { backgroundColor: statusColor }]}>
        <Text style={styles.statusText}>{String(pet.status).toUpperCase()}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={[styles.name, { color: colors.textLight }]} numberOfLines={1}>
            {pet.name}
          </Text>
          <Ionicons
            name={pet.gender === 'Hembra' ? 'female' : 'male'}
            size={16}
            color={pet.gender === 'Hembra' ? '#EC4899' : '#3B82F6'}
          />
        </View>

        <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
          {[pet.breed, pet.age].filter(Boolean).join(' • ')}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
            {pet.location}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, borderWidth: 1, overflow: 'hidden', marginBottom: 16 },
  image: { width: '100%', height: 200 },
  status: { position: 'absolute', top: 12, left: 12, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  body: { padding: 14, gap: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { flex: 1, fontSize: 18, fontWeight: '800' },
  meta: { fontSize: 13 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
