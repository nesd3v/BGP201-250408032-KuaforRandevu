import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
}

// Liste satırı: solda serif ad ve kategori, sağda altın fiyat. Alt kenarda ince çizgi.
export default function ServiceCard({ service, onPress }: ServiceCardProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.meta}>
          {service.category} · {service.durationMin} dakika
        </Text>
      </View>
      <Text style={styles.price}>{service.price} ₺</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: BORDER_WIDTH,
    borderBottomColor: COLORS.border,
  },
  info: { flex: 1 },
  name: { fontSize: FONT_SIZES.subtitle, fontFamily: FONTS.serif, color: COLORS.text },
  meta: { fontSize: FONT_SIZES.small, color: COLORS.textLight, marginTop: SPACING.xs },
  price: { fontSize: FONT_SIZES.subtitle, fontFamily: FONTS.serif, color: COLORS.accent },
});
