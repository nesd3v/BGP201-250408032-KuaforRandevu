import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Açılış sekmesi: büyük serif başlık, altın çizgi, kısa tanıtım ve iki eylem.
export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { appointments, status } = useAppointments();
  const activeCount = appointments.filter((a) => a.status === 'Aktif').length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>BAYAN KUAFÖRÜ</Text>
      <Text style={styles.title}>Randevu{'\n'}Sistemi</Text>
      <View style={styles.rule} />
      <Text style={styles.body}>
        Hizmetlerimizi inceleyin, size uygun tarih ve saati seçerek randevunuzu oluşturun.
      </Text>
      <Text style={styles.status}>Aktif randevunuz: {status === 'ready' ? activeCount : '—'}</Text>

      <CustomButton title="Hizmetleri İncele" onPress={() => navigation.navigate('MainTabs', { screen: 'Services' })} />

      <Text style={styles.footnote}>Resmi tatil günleri randevuya kapalıdır.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.xl, flexGrow: 1, justifyContent: 'center' },
  kicker: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    letterSpacing: 4,
    color: COLORS.accent,
  },
  title: {
    fontSize: FONT_SIZES.hero,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginTop: SPACING.sm,
    lineHeight: 48,
  },
  rule: {
    height: BORDER_WIDTH,
    backgroundColor: COLORS.primary,
    width: 56,
    marginVertical: SPACING.lg,
  },
  body: {
    fontSize: FONT_SIZES.body,
    color: COLORS.textLight,
    lineHeight: 23,
  },
  status: {
    fontSize: FONT_SIZES.small,
    color: COLORS.accent,
    marginTop: SPACING.md,
    letterSpacing: 1,
  },
  footnote: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginTop: SPACING.xl,
    textAlign: 'center',
  },
});
