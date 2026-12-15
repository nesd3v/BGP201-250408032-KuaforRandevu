import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_WIDTH, COLORS, FONT_SIZES, FONTS } from '../constants/theme';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ServicesScreen from '../screens/ServicesScreen';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const TAB_ICONS: Record<keyof TabParamList, IconName> = {
  Home: 'home-outline',
  Services: 'cut-outline',
  Appointments: 'calendar-outline',
  Profile: 'person-outline',
};

// Alt menü: koyu zemin, ince üst çizgi, altın aktif sekme
export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarLabelStyle: { fontFamily: FONTS.serif, fontSize: FONT_SIZES.small },
        headerStyle: { backgroundColor: COLORS.background },
        headerShadowVisible: false,
        headerTitleStyle: { fontFamily: FONTS.serif, color: COLORS.text },
        headerTintColor: COLORS.primary,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopWidth: BORDER_WIDTH,
          borderTopColor: COLORS.border,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Ana Sayfa' }} />
      <Tab.Screen name="Services" component={ServicesScreen} options={{ title: 'Hizmetler' }} />
      <Tab.Screen
        name="Appointments"
        component={AppointmentsScreen}
        options={{ title: 'Randevularım' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}
