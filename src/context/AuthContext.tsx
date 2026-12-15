import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth } from '../services/firebase';

// Kimlik doğrulama durumu (12. hafta: Firebase Authentication)

interface AuthContextValue {
  user: User | null;
  loading: boolean; // oturum durumu ilk kez kontrol edilirken true
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInAsGuest: () => Promise<void>; // anonim giriş (Firebase'de Anonim sağlayıcı açık olmalı)
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  // Profil adı değişince bağlamın yeniden çizilmesi için sayaç
  const [, setProfileVersion] = useState(0);

  // Oturum her değiştiğinde (giriş, çıkış, uygulama açılışı) bu dinleyici çalışır
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signUp = async (name: string, email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: name.trim() });
    // Aynı kullanıcı nesnesi güncellendi; bağlamın yeniden çizilmesini sağlarız
    setProfileVersion((v) => v + 1);
  };

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signInAsGuest = async () => {
    await signInAnonymously(auth);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user: user ? auth.currentUser : null,
        loading,
        signUp,
        signIn,
        signInAsGuest,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth, AuthProvider içinde kullanılmalı');
  }
  return ctx;
}

// Firebase hata kodlarını kullanıcıya gösterilecek Türkçe mesajlara çevirir
export function authErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code: unknown }).code)
    : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'E-posta adresi geçersiz.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresiyle zaten bir hesap var.';
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalı.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-posta veya şifre hatalı.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.';
    case 'auth/network-request-failed':
      return 'İnternet bağlantısı yok.';
    case 'auth/operation-not-allowed':
      return 'Bu giriş yöntemi kapalı. Firebase konsolunda sağlayıcıyı açın.';
    default:
      return 'Bir hata oluştu. Lütfen tekrar deneyin.';
  }
}
