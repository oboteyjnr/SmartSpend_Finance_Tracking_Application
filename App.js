import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider, useSelector } from 'react-redux';
import { NavigationContainer, DefaultTheme as NavigationDefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider as PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import { persistor, store } from './src/store';

const paperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0f766e',
    secondary: '#1d4ed8',
    surface: '#f8fafc',
    background: '#ecfeff',
  },
};

const paperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#5eead4',
    secondary: '#93c5fd',
    surface: '#0f172a',
    background: '#020617',
  },
};

const navigationLightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: '#0f766e',
    background: '#ecfeff',
    card: '#f8fafc',
    text: '#0f172a',
    border: '#bae6fd',
  },
};

const navigationDarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: '#5eead4',
    background: '#020617',
    card: '#0f172a',
    text: '#e2e8f0',
    border: '#1e293b',
  },
};

function AppContent() {
  const isDarkMode = useSelector((state) => state.settings.theme === 'dark');

  return (
    <SafeAreaProvider>
      <PaperProvider theme={isDarkMode ? paperDarkTheme : paperLightTheme}>
        <NavigationContainer theme={isDarkMode ? navigationDarkTheme : navigationLightTheme}>
          <StatusBar style={isDarkMode ? 'light' : 'dark'} />
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppContent />
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}
