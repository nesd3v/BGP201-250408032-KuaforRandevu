import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import ProfilePhoto from '../components/ProfilePhoto';
import CustomButton from '../components/CustomButton';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';
import { useAuth } from '../context/AuthContext';

// Profil: giriş yapan kullanıcının bilgileri, randevu sayısı ve çıkış butonu (12. hafta)
export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { appointments, status } = useAppointments();

  const isGuest = user?.isAnonymous ?? false;
  const displayName = isGuest ? 'Misafir' : user?.displayName || 'Kullanıcı';
  const initial = displayName.charAt(0).toUpperCase();

  const handleSignOut = () => {
    const message = isGuest
      ? 'Misafir hesabınızdan çıkarsanız randevularınıza bu hesapla tekrar erişemezsiniz.'
      : 'Hesabınızdan çıkmak istediğinize emin misiniz?';
    Alert.alert('Çıkış yap', message, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkış yap', style: 'destructive', onPress: () => signOut().catch(() => Alert.alert('Çıkış yapılamadı')) },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ProfilePhoto key={user?.uid} initial={initial} />
      <Text style={styles.name}>{displayName}</Text>
      <Text style={styles.email}>{isGuest ? 'Kayıtsız misafir hesabı' : user?.email}</Text>

      <View style={styles.box}>
        <Text style={styles.boxLabel}>Toplam randevu</Text>
        <Text style={styles.boxValue}>{status === 'ready' ? appointments.length : '—'}</Text>
      </View>

      <CustomButton title="Çıkış yap" variant="outline" onPress={handleSignOut} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: SPACING.lg, paddingTop: SPACING.xl },
  name: {
    fontSize: FONT_SIZES.title,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  email: { fontSize: FONT_SIZES.body, color: COLORS.textLight, textAlign: 'center', marginTop: SPACING.xs },
  box: {
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    marginVertical: SPACING.xl,
    alignItems: 'center',
  },
  boxLabel: { fontSize: FONT_SIZES.small, color: COLORS.textLight, letterSpacing: 1, textTransform: 'uppercase' },
  boxValue: { fontSize: FONT_SIZES.hero, fontFamily: FONTS.serif, color: COLORS.accent, marginTop: SPACING.xs },
});
