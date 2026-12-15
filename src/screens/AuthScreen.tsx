import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { authErrorMessage, useAuth } from '../context/AuthContext';

type Mode = 'login' | 'register';

// Giriş ve kayıt ekranı (12. hafta: Firebase Authentication). Giriş yapılmadan uygulamaya geçilmez.
export default function AuthScreen() {
  const { signIn, signUp, signInAsGuest } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isRegister = mode === 'register';

  // Misafir girişi: hesap yok, anonim Firebase kullanıcısı oluşturulur
  const handleGuest = async () => {
    setError(null);
    setBusy(true);
    try {
      await signInAsGuest();
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    if (isRegister && name.trim().length < 2) {
      setError('Lütfen adınızı girin.');
      return;
    }
    if (!email.trim() || !password) {
      setError('E-posta ve şifre zorunlu.');
      return;
    }
    setBusy(true);
    try {
      if (isRegister) {
        await signUp(name, email, password);
      } else {
        await signIn(email, password);
      }
      // Başarılı girişten sonra AppNavigator ekranı otomatik değiştirir
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>BAYAN KUAFÖRÜ</Text>
        <Text style={styles.title}>{isRegister ? 'Hesap oluştur' : 'Giriş yap'}</Text>
        <Text style={styles.subtitle}>
          {isRegister
            ? 'Randevu alabilmek için bir hesap oluşturun.'
            : 'Randevularınızı görmek için giriş yapın.'}
        </Text>

        {isRegister && (
          <FormInput
            label="Ad Soyad"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        )}
        <FormInput
          label="E-posta"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <FormInput
          label="Şifre"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          placeholder="En az 6 karakter"
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <CustomButton
          title={busy ? 'Lütfen bekleyin...' : isRegister ? 'Kayıt ol' : 'Giriş yap'}
          onPress={handleSubmit}
          disabled={busy}
        />
        <CustomButton
          title={isRegister ? 'Zaten hesabım var' : 'Hesabım yok, kayıt ol'}
          variant="outline"
          onPress={() => {
            setError(null);
            setMode(isRegister ? 'login' : 'register');
          }}
        />
        <CustomButton
          title="Misafir olarak devam et"
          variant="light"
          onPress={handleGuest}
          disabled={busy}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.xl, flexGrow: 1, justifyContent: 'center' },
  kicker: { fontSize: FONT_SIZES.small, fontWeight: '600', letterSpacing: 4, color: COLORS.accent },
  title: { fontSize: FONT_SIZES.title, fontWeight: '600', color: COLORS.primary, marginTop: SPACING.sm },
  subtitle: { fontSize: FONT_SIZES.body, color: COLORS.textLight, marginTop: SPACING.xs, marginBottom: SPACING.xl },
  error: { fontSize: FONT_SIZES.small, color: COLORS.danger, marginBottom: SPACING.sm },
});
