// Ekran adlarını ve ekranlar arasında gönderilebilecek bilgileri tanımlar.
import type { NavigatorScreenParams } from '@react-navigation/native';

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
