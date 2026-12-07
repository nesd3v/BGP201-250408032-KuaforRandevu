import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { BORDER_WIDTH, COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

// Altın dolgulu ana buton ya da ince altın çerçeveli ikincil buton.
type Variant = 'primary' | 'outline' | 'light' | 'danger';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
}

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: CustomButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, VARIANT_STYLES[variant], disabled && styles.disabled]}
    >
      <Text style={[styles.text, TEXT_STYLES[variant]]}>{title}</Text>
    </Pressable>
  );
}

const VARIANT_STYLES = {
  primary: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  outline: { backgroundColor: 'transparent', borderColor: COLORS.primary },
  light: { backgroundColor: COLORS.card, borderColor: COLORS.border },
  danger: { backgroundColor: 'transparent', borderColor: COLORS.danger },
};

const TEXT_STYLES = {
  primary: { color: COLORS.onPrimary },
  outline: { color: COLORS.primary },
  light: { color: COLORS.text },
  danger: { color: COLORS.danger },
};

const styles = StyleSheet.create({
  base: {
    borderWidth: BORDER_WIDTH,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  disabled: { opacity: 0.4 },
  text: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
