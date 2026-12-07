import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceDetail'>;

// Hizmet detayı: kategori, serif ad, açıklama ve altın çizgili bilgi tablosu.
export default function ServiceDetailScreen({ route, navigation }: Props) {
  const { serviceId } = route.params;
  const service = MOCK_SERVICES.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.description}>Hizmet bulunamadı.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>{service.category.toUpperCase()}</Text>
      <Text style={styles.name}>{service.name}</Text>
      <Text style={styles.description}>{service.description}</Text>

      <View style={styles.table}>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Süre</Text>
          <Text style={styles.tableValue}>{service.durationMin} dakika</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableLabel}>Ücret</Text>
          <Text style={styles.tableValueAccent}>{service.price} ₺</Text>
        </View>
      </View>

      <CustomButton
        title="Randevu Al"
        onPress={() => navigation.navigate('Booking', { serviceId: service.id })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  kicker: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    letterSpacing: 3,
    color: COLORS.accent,
  },
  name: {
    fontSize: FONT_SIZES.title,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  description: {
    fontSize: FONT_SIZES.body,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    lineHeight: 23,
  },
  table: {
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: COLORS.border,
    marginTop: SPACING.xl,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: BORDER_WIDTH,
    borderBottomColor: COLORS.border,
  },
  tableLabel: { fontSize: FONT_SIZES.body, color: COLORS.textLight },
  tableValue: { fontSize: FONT_SIZES.body, color: COLORS.text },
  tableValueAccent: { fontSize: FONT_SIZES.body, fontFamily: FONTS.serif, color: COLORS.accent },
});
