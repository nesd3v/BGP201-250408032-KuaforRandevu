import type { NavigatorScreenParams } from '@react-navigation/native';

// Ekran parametre tipleri (7. hafta: React Navigation + TypeScript).
// Alt menüde üç sekme var; hizmet detayı ve randevu ekranı üst yığında açılır.

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  ServiceDetail: { serviceId: string };
  Booking: { serviceId: string };
};

export type TabParamList = {
  Home: undefined;
  Services: undefined;
  Appointments: undefined;
};
