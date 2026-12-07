import React from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import AppointmentCard from '../components/AppointmentCard';
import EmptyView from '../components/EmptyView';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';

// 11. hafta bonus: randevular durumlarına göre gruplanmış SectionList.
// Boş grup gösterilmez; hiç randevu yoksa boş durum mesajı çıkar.
export default function AppointmentsScreen() {
  const { appointments, cancelAppointment } = useAppointments();

  const sections = [
    { title: 'Aktif randevular', data: appointments.filter((a) => a.status === 'Aktif') },
    { title: 'İptal edilenler', data: appointments.filter((a) => a.status === 'İptal') },
  ].filter((section) => section.data.length > 0);

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <AppointmentCard appointment={item} onCancel={() => cancelAppointment(item.id)} />
        )}
        ListEmptyComponent={
          <EmptyView message="Henüz randevunuz yok. Hizmetler sekmesinden randevu alabilirsiniz." />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  sectionTitle: {
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
});
