import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/theme';
import { CountryProvider } from './src/context/CountryProvider';
import { AppNavigator } from './src/navigation';
import './src/locale/i18n';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <CountryProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </CountryProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

