import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS, RADIUS, SPACING } from '../constants/theme';
import { Appointment } from '../types';
import CustomButton from './CustomButton';

interface AppointmentCardProps {
  appointment: Appointment;
  onCancel: () => void;
  onDelete: () => void;
}

// Randevu kartı: aktifse iptal, iptal edilmişse silme butonu gösterir.
export default function AppointmentCard({ appointment, onCancel, onDelete }: AppointmentCardProps) {
  const isActive = appointment.status === 'Aktif';
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{appointment.serviceName}</Text>
        <Text style={[styles.status, isActive ? styles.statusActive : styles.statusCancelled]}>
          {appointment.status}
        </Text>
      </View>
      <Text style={styles.when}>
        {appointment.date} · {appointment.time}
      </Text>
      <View style={styles.row}>
        <Text style={styles.meta}>{appointment.customerName}</Text>
        <Text style={styles.price}>{appointment.price} ₺</Text>
      </View>
      {appointment.note.length > 0 && <Text style={styles.note}>Not: {appointment.note}</Text>}
      {isActive ? (
        <CustomButton title="Randevuyu İptal Et" variant="outline" onPress={onCancel} />
      ) : (
        <CustomButton title="Kaydı Sil" variant="danger" onPress={onDelete} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: BORDER_WIDTH,
    borderRadius: RADIUS.lg,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: FONT_SIZES.subtitle, fontFamily: FONTS.serif, color: COLORS.text, flex: 1 },
  status: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginLeft: SPACING.sm,
  },
  statusActive: { color: COLORS.success },
  statusCancelled: { color: COLORS.danger },
  when: { fontSize: FONT_SIZES.body, color: COLORS.accent, marginTop: SPACING.sm },
  meta: { fontSize: FONT_SIZES.body, color: COLORS.textLight, marginTop: SPACING.xs },
  price: { fontSize: FONT_SIZES.body, fontWeight: '600', color: COLORS.text, marginTop: SPACING.xs },
  note: { fontSize: FONT_SIZES.small, color: COLORS.textLight, marginTop: SPACING.sm },
});
