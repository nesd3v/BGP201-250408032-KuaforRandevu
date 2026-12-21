import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';

interface EmptyViewProps {
  message: string;
}

// Boş liste durumu: ortalanmış serif mesaj
export default function EmptyView({ message }: EmptyViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: SPACING.xl, paddingHorizontal: SPACING.lg },
  text: {
    fontSize: FONT_SIZES.subtitle,
    fontFamily: FONTS.serif,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});
