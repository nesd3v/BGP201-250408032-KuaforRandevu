// Firebase Auth'un React Native kalıcılık fonksiyonu çalışma zamanında Metro tarafından gelir,
// ama TypeScript varsayılan tip dosyasında bulamıyor. Bu bildirim yalnızca tipi tanıtır.
import type { Persistence } from 'firebase/auth';

declare module 'firebase/auth' {
  export function getReactNativePersistence(storage: unknown): Persistence;
}
