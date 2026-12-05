// Archivo: src/modules/adoption/components/FilterChipRow.jsx

import { ScrollView } from 'react-native';

import FilterChip from './FilterChip';

/** Fila horizontal de chips: `options` es una lista de textos (ver model/filters.js). */
export default function FilterChipRow({ options, selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {options.map((option) => (
        <FilterChip
          key={option}
          label={option}
          active={selected === option}
          onPress={() => onSelect(option)}
        />
      ))}
    </ScrollView>
  );
}
