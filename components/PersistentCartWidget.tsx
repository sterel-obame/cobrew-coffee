import { Cart } from '@/components/Cart';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export const PersistentCartWidget = () => {
    const { state } = useCart();
    const router = useRouter();

    if (state.count === 0) return null;

    return (
        <View style={styles.container}>
            <Cart
                price={state.total.toFixed(2)}
                itemCount={state.count}
                onGoToCart={() => router.push('/(tabs)/shop/cart')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0, // au-dessus du bouton flottant (~90) + un peu d'espace
        left: 24,
        right: 24,
        zIndex: 2000,
        elevation: 10,
    },
});