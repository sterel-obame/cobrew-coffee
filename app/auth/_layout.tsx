import { useAuth } from '@/context/AuthContext';
import { Redirect, Stack } from 'expo-router';

export default function AuthLayout() {
    const { state } = useAuth();

    // Si l'utilisateur est connecté, rediriger vers l'accueil
    if (!state.loading && state.user) {
        return <Redirect href="/(tabs)/home" />;
    }

    return (
        <Stack>
            <Stack.Screen name="sign-in" options={{ headerShown: false }} />
            <Stack.Screen name="sign-up" options={{ headerShown: false }} />
        </Stack>
    );
}