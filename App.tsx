import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppointmentsProvider } from './src/context/AppointmentsContext';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppointmentsProvider>
          <AppNavigator />
          <StatusBar style="light" />
        </AppointmentsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
