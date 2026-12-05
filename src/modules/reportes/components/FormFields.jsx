import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../../../styles/Reportes.js";

export function SelectField({
  icon,
  placeholder,
  value,
  options,
  onSelect,
  isOpen,
  onToggle,
  error,
  colors,
}) {
  const selected = options.find((o) => o.value === value);

  return (
    <View style={styles.group}>
      <TouchableOpacity
        style={[
          styles.inputContainerOutline,
          { backgroundColor: colors.surface, borderColor: colors.border },
          !!error && styles.inputError,
        ]}
        onPress={onToggle}
        activeOpacity={0.8}
      >
        <Ionicons name={icon} size={20} color={colors.textMuted} />
        <Text
          style={[
            styles.selectText,
            { color: colors.textLight },
            !selected && styles.placeholderText,
            !selected && { color: colors.textMuted },
          ]}
        >
          {selected ? selected.label : placeholder}
        </Text>
        <Ionicons
          name={isOpen ? "chevron-up-outline" : "chevron-down-outline"}
          size={18}
          color={colors.textMuted}
        />
      </TouchableOpacity>

      {isOpen && (
        <View
          style={[
            styles.dropdownMenu,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {options.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.dropdownItem,
                { borderBottomColor: colors.border },
              ]}
              onPress={() => onSelect(item.value)}
            >
              <Text
                style={[styles.dropdownItemText, { color: colors.textLight }]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

export function TextField({
  icon,
  placeholder,
  value,
  onChangeText,
  error,
  multiline = false,
  keyboardType = "default",
  colors,
}) {
  return (
    <View style={styles.group}>
      <View
        style={[
          styles.inputContainerOutline,
          { backgroundColor: colors.surface, borderColor: colors.border },
          multiline && styles.inputContainerMultiline,
          !!error && styles.inputError,
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color={colors.textMuted}
          style={multiline ? { marginTop: 6 } : null}
        />
        <TextInput
          style={[
            styles.inputText,
            { color: colors.textLight },
            multiline && styles.inputTextMultiline,
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          textAlignVertical={multiline ? "top" : "center"}
          keyboardType={keyboardType}
        />
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

export function AnonimoToggle({ value, onChange, colors }) {
  return (
    <View
      style={[
        styles.anonRow,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.anonIconWrap}>
        <Ionicons name="eye-off-outline" size={20} color={colors.textMuted} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.anonTitle, { color: colors.textLight }]}>
          Reporte anónimo
        </Text>
        <Text style={[styles.anonSubtitle, { color: colors.textMuted }]}>
          Tu identidad estará protegida ante terceros
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.border, true: colors.activePurple }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

export function BotonEnviar({ texto, onPress, colors }) {
  return (
    <>
      <TouchableOpacity
        style={[styles.submitButton, { backgroundColor: colors.activePurple }]}
        activeOpacity={0.85}
        onPress={onPress}
      >
        <Ionicons name="send-outline" size={19} color="#ffffff" />
        <Text style={[styles.submitButtonText, { color: "#ffffff" }]}>
          {texto}
        </Text>
      </TouchableOpacity>
      <Text style={[styles.submitNote, { color: colors.textMuted }]}>
        Al enviar, se alertará de inmediato a la red de rescatistas y cuadrilla
        de bienestar animal en Popayán.
      </Text>
    </>
  );
}