import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { Auth, getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Firebase bağlantısı (12. hafta). Anahtarlar .env dosyasından gelir ve Git'e girmez.
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Eksik anahtar varsa uygulama açılmadan net bir hata verir.
const missing = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  throw new Error(`Firebase ayarları eksik: ${missing.join(', ')}. .env dosyasını kontrol et.`);
}

// Uygulama yeniden yüklenince ikinci kez başlatılmasın diye önce mevcut olanı kullanır.
export const firebaseApp: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Oturum AsyncStorage'da saklanır; uygulama kapanınca kullanıcı çıkmış olmaz.
function createAuth(app: FirebaseApp): Auth {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch {
    // Auth zaten başlatılmışsa (ör. hot reload) mevcut örneği kullan
    return getAuth(app);
  }
}

export const auth: Auth = createAuth(firebaseApp);
export const db: Firestore = getFirestore(firebaseApp);
