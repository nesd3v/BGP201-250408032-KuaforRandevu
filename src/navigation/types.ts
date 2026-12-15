import type { NavigatorScreenParams } from '@react-navigation/native';

// Ekran parametre tipleri (7. hafta: React Navigation + TypeScript).
// Giriş yapılmadıysa yalnızca Auth ekranı açılır. Giriş sonrası alt menü (sekmeler) ve üst yığın kullanılır.

export type RootStackParamList = {
  Auth: undefined;
  MainTabs: NavigatorScreenParams<TabParamList>;
  ServiceDetail: { serviceId: string };
  Booking: { serviceId: string };
};

export type TabParamList = {
  Home: undefined;
  Services: undefined;
  Appointments: undefined;
  Profile: undefined;
};
