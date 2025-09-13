import React, { useEffect } from 'react';
import FontDisplay from 'expo-font/build/FontDisplay';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { store } from '../src/store';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="auth" options={{ headerShown: false }} />
          <Stack.Screen 
            name="product/[id]" 
            options={{ 
              headerShown: true,
              title: 'Product Details',
              headerBackTitleVisible: false,
            }} 
          />
          <Stack.Screen 
            name="search" 
            options={{ 
              headerShown: true,
              title: 'Search',
              headerBackTitleVisible: false,
            }} 
          />
          <Stack.Screen 
            name="wishlist" 
            options={{ 
              headerShown: true,
              title: 'Wishlist',
              headerBackTitleVisible: false,
            }} 
          />
          <Stack.Screen 
            name="settings" 
            options={{ 
              headerShown: true,
              title: 'Settings',
              headerBackTitleVisible: false,
            }} 
          />
        </Stack>
      </SafeAreaProvider>
    </Provider>
  );
}