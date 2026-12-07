import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { BORDER_WIDTH, COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

// İnce çerçeveli arama alanı
export default function SearchBar({ value, onChangeText, placeholder = 'Ara...' }: SearchBarProps) {
  return (
    <View style={styles.wrap}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        returnKeyType="search"
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
  },
  input: {
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
  },
});
