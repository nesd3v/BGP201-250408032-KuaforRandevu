// Randevuları listeler ve kullanıcının onları iptal etmesini veya silmesini sağlar.
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text } from 'react-native';
import AppointmentCard from '../components/AppointmentCard';
import CustomButton from '../components/CustomButton';
import EmptyView from '../components/EmptyView';
import { COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';

export default function AppointmentsScreen() {
  const { appointments, status, retry, cancelAppointment, deleteAppointment } = useAppointments();

  function showError() {
    Alert.alert('Hata', 'İşlem tamamlanamadı. İnternet bağlantınızı kontrol edin.');
  }

  const confirmDelete = (id: string) => {
    Alert.alert('Kaydı sil', 'Bu randevu kaydı kalıcı olarak silinecek.', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => deleteAppointment(id).catch(showError) },
    ]);
  };

  function renderEmpty() {
    if (status === 'loading') {
      return <ActivityIndicator color={COLORS.primary} accessibilityLabel="Randevular yükleniyor" />;
    }
    if (status === 'error') {
      return (
        <>
          <EmptyView message="Randevular yüklenemedi. Bağlantınızı kontrol edin." />
          <CustomButton title="Tekrar dene" onPress={retry} />
        </>
      );
    }
    return <EmptyView message="Henüz randevunuz yok. Hizmetler ekranından randevu alabilirsiniz." />;
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      ListHeaderComponent={<Text style={styles.title}>Randevularım</Text>}
      ListEmptyComponent={renderEmpty()}
      data={status === 'ready' ? appointments : []}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <AppointmentCard
          appointment={item}
          onCancel={() => cancelAppointment(item.id).catch(showError)}
          onDelete={() => confirmDelete(item.id)}
        />
      )}
    />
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
