// Kamera izni ister ve çekilen profil fotoğrafını geçici olarak gösterir.
import { useState } from 'react';
import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import { requireOptionalNativeModule } from 'expo';
import { COLORS, FONT_SIZES, FONTS } from '../constants/theme';
import CustomButton from './CustomButton';

interface CameraPicker {
  requestCameraPermissionsAsync(): Promise<{ granted: boolean; canAskAgain: boolean }>;
  launchCameraAsync(options: { mediaTypes: string[]; quality: number }): Promise<{
    canceled: boolean;
    assets: { uri: string }[] | null;
  }>;
}

// Expo Go içinde gelen modül, ayrı derlemelerde expo-image-picker gerektirir.
const picker = requireOptionalNativeModule<CameraPicker>('ExponentImagePicker')
  ?? requireOptionalNativeModule<CameraPicker>('ExpoImagePicker');

export default function ProfilePhoto({ initial }: { initial: string }) {
  const [photo, setPhoto] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function takePhoto() {
    if (!picker) {
      Alert.alert('Kamera kullanılamıyor', 'Bu özellik için uygulamayı Expo Go ile açın.');
      return;
    }
    setBusy(true);
    try {
      const permission = await picker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        if (permission.canAskAgain) {
          Alert.alert('İzin verilmedi', 'Fotoğraf çekmek için kamera izni gerekiyor.');
        } else {
          Alert.alert('Kamera izni kapalı', 'Ayarlardan kamera erişimini açabilirsiniz.', [
            { text: 'Vazgeç', style: 'cancel' },
            { text: 'Ayarlar', onPress: () => Linking.openSettings().catch(() => Alert.alert('Ayarlar açılamadı')) },
          ]);
        }
        return;
      }
      const result = await picker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.6 });
      if (!result.canceled && result.assets?.length) setPhoto(result.assets[0].uri);
    } catch {
      Alert.alert('Fotoğraf çekilemedi', 'Kamerayı kontrol edip tekrar deneyin.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <View style={styles.avatar}>
        {photo ? (
          <Image source={{ uri: photo }} style={StyleSheet.absoluteFill} accessibilityLabel="Profil fotoğrafı" />
        ) : (
          <Text style={styles.initial}>{initial}</Text>
        )}
      </View>
      <CustomButton
        title={photo ? 'Yeniden çek' : 'Profil fotoğrafı çek'}
        variant="outline"
        onPress={takePhoto}
        disabled={busy}
      />
    </>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: 'hidden',
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  initial: { color: COLORS.onPrimary, fontSize: FONT_SIZES.hero, fontFamily: FONTS.serif },
});
