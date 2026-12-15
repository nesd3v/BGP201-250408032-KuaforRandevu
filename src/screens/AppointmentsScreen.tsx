import React from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import AppointmentCard from '../components/AppointmentCard';
import EmptyView from '../components/EmptyView';
import { COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';

// Randevularım: Firestore'dan canlı gelen kayıtların listesi. Hiç randevu yoksa bilgilendirme mesajı.
export default function AppointmentsScreen() {
  const { appointments, cancelAppointment, deleteAppointment } = useAppointments();

  const run = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch {
      Alert.alert('Hata', 'İşlem tamamlanamadı. İnternet bağlantınızı kontrol edin.');
    }
  };

  const confirmDelete = (id: string) => {
    Alert.alert('Kaydı sil', 'Bu randevu kaydı kalıcı olarak silinecek.', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => run(() => deleteAppointment(id)) },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Randevularım</Text>
      {appointments.length === 0 ? (
        <EmptyView message="Henüz randevunuz bulunmuyor. Hizmetler ekranından randevu alabilirsiniz." />
      ) : (
        appointments.map((a) => (
          <AppointmentCard
            key={a.id}
            appointment={a}
            onCancel={() => run(() => cancelAppointment(a.id))}
            onDelete={() => confirmDelete(a.id)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  title: {
    fontSize: FONT_SIZES.title,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
});
