import { AddressProvider } from '@/context/AddressContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { PaymentProvider } from '@/context/PaymentContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const { state } = useAuth();
    const [fontsLoaded, fontError] = useFonts({
    'OpenSans-Regular': require('../assets/fonts/OpenSans-Regular.ttf'),
    'OpenSans-Bold': require('../assets/fonts/OpenSans-Bold.ttf'),
    'OpenSans-Medium': require('../assets/fonts/OpenSans-Medium.ttf'),
    // Ajoute d'autres polices si nécessaire
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      // Cache la splash screen une fois les polices chargées (ou en cas d'erreur)
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Ne rends rien tant que les polices ne sont pas chargées
  if (!fontsLoaded && !fontError) {
    return null;
  }

  // En cas d’erreur de police, tu peux choisir d’afficher un message ou de continuer
  if (fontError) {
    console.warn('Erreur de chargement des polices:', fontError);
    // Optionnel : tu peux quand même afficher l’UI avec des polices par défaut
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }} >
      <SafeAreaView style={{ flex: 1 }}>
        <AuthProvider>
          <CartProvider>
            <AddressProvider>
              <PaymentProvider>
                <BottomSheetModalProvider>
                  <Stack
                    initialRouteName='index'
                  >
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    <Stack.Screen name="index" options={{  headerShown: false }} />
                  </Stack>
                  <StatusBar style="auto" backgroundColor="#070B11" />
                </BottomSheetModalProvider>
              </PaymentProvider>
            </AddressProvider>
          </CartProvider>
        </AuthProvider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
