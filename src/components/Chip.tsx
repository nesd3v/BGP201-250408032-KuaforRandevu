import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { BORDER_WIDTH, COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

// İnce altın çerçeveli etiket. Seçiliyken altın dolgu alır.
export default function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderWidth: BORDER_WIDTH,
    borderRadius: RADIUS.pill,
    borderColor: COLORS.primary,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  selected: { backgroundColor: COLORS.primary },
  text: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    letterSpacing: 1,
  },
  selectedText: { color: COLORS.onPrimary },
});
