import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS, FONTS } from '../constants/theme';
import BookingScreen from '../screens/BookingScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import TabNavigator from './TabNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: COLORS.background, card: COLORS.background },
};

// Alt menü (sekmeler) + üstüne açılan hizmet detayı ve randevu ekranları
export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerShadowVisible: false,
          headerTitleStyle: { fontFamily: FONTS.serif, color: COLORS.text },
          headerTintColor: COLORS.primary,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{ title: 'Hizmet Detayı' }}
        />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Randevu Al' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
