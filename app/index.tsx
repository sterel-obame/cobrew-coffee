// app/index.tsx
import { Redirect, useRouter } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import SplashDesign from "../components/SplashDesign";

export default function SplashScreen() {
    const router = useRouter();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const checkAuthState = async () => {
            try {
                // Vérifie si un utilisateur est sauvegardé
                const userJson = await SecureStore.getItemAsync('auth-user');
                
                // Simule un petit délai pour l'UX (optionnel)
                await new Promise(resolve => setTimeout(resolve, 1000));

                if (userJson) {
                    // Utilisateur connecté → aller à l'accueil
                    router.replace('/(tabs)/home');
                } else {
                    // Pas connecté → aller à l'inscription
                    router.replace('/auth/sign-up');
                }
            } catch (error) {
                console.warn('Session check failed:', error);
                router.replace('/auth/sign-up');
            } finally {
                setIsReady(true);
            }
        };

        checkAuthState();
    }, [router]);

    if (!isReady) {
        return (
            <View style={{ flex: 1 }}>
                <StatusBar style="auto" backgroundColor="#070B11" />
                <SplashDesign />
            </View>
        );
    }

    // La redirection est déjà faite via router.replace()
    // Cette ligne ne devrait jamais être atteinte
    return <Redirect href="/auth/sign-up" />;
}
