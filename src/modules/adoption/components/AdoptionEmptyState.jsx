// Archivo: src/modules/adoption/components/AdoptionEmptyState.jsx

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/shared/hooks/ThemeContext';

/** Se muestra cuando los filtros no encuentran ninguna mascota. */
export default function AdoptionEmptyState({ onClearFilters }) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={46} color={colors.textMuted} />
      <Text style={[styles.title, { color: colors.textLight }]}>No encontramos mascotas</Text>
      <Text style={[styles.message, { color: colors.textMuted }]}>
        Prueba con otros filtros o una búsqueda distinta.
      </Text>

      {onClearFilters && (
        <TouchableOpacity
          onPress={onClearFilters}
          style={[styles.button, { backgroundColor: colors.activePurple }]}
        >
          <Text style={styles.buttonText}>Limpiar filtros</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60, gap: 8 },
  title: { fontSize: 17, fontWeight: '700', marginTop: 6 },
  message: { fontSize: 14, textAlign: 'center', paddingHorizontal: 32 },
  button: { marginTop: 10, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
