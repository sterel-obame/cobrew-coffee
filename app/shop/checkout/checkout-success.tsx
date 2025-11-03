// app/shop/checkout-success.tsx
import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import { Order } from '@/types/contextTypes';
import { AntDesign } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';


const CheckoutSuccess = () => {
    const router = useRouter();
    const { state: cartState, dispatch: cartDispatch } = useCart();

    // ✅ Générer un ID URL-safe (sans caractères spéciaux)
    const orderId = React.useMemo(() => `ord_${Date.now()}`, []);

    const handleBackToHome = () => {
        const subtotal = cartState.total;
        const shipping = 4.99;
        const tax = subtotal * 0.1;
        const total = subtotal + shipping + tax;

        const newOrder: Order = {
            id: orderId,
            date: new Date().toLocaleDateString('en-US'),
            items: [...cartState.items],
            total,
            shippingAddressId: 'addr_1',
            paymentMethod: 'card',
            status: 'processing',
        };

        cartDispatch({ type: 'ADD_ORDER', payload: newOrder });

        // Vider le panier après un délai
        setTimeout(() => {
            cartDispatch({ type: 'CLEAR_CART' });
            router.replace('/(tabs)/home');
        }, 100);
    };

    const handleContinueShopping = () => {
        cartDispatch({ type: 'CLEAR_CART' });
        router.replace('/(tabs)/shop');
    };

    const handleViewOrder = () => {
        // 1. Créer et enregistrer la commande
        const subtotal = cartState.total;
        const shipping = 4.99;
        const tax = subtotal * 0.1;
        const total = subtotal + shipping + tax;

        const newOrder: Order = {
            id: orderId,
            date: new Date().toLocaleDateString('en-US'),
            items: [...cartState.items],
            total,
            shippingAddressId: 'addr_1',
            paymentMethod: 'card',
            status: 'processing',
        };

        cartDispatch({ type: 'ADD_ORDER', payload: newOrder });

        // 2. Naviguer APRÈS avoir enregistré
        router.push(`/shop/order/${orderId}`);
        
        // 3. Vider le panier APRÈS un court délai (pour laisser le temps à l'écran de commande de lire les données)
        setTimeout(() => {
            cartDispatch({ type: 'CLEAR_CART' });
        }, 100);
    };
    

    const subtotal = cartState.total;
    const shipping = 4.99;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    return (
        <>
        <Stack.Screen options={{ headerShown: false }} />
        <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.iconContainer}>
                <AntDesign name="check-circle" size={80} color={Colors.secondaryColor400} />
            </View>

            <CustomText size={28} weight="bold" color={Colors.text300} style={styles.title}>
                Order Confirmed!
            </CustomText>

            <CustomText size={16} weight="regular" color={Colors.text200} style={styles.subtitle}>
                Your order #{orderId} {/* ✅ affiche orderId */}
            </CustomText>

            <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                    <CustomText size={16} weight="regular" color={Colors.text200}>
                        Total Paid
                    </CustomText>
                    <CustomText size={18} weight="bold" color={Colors.text300}>
                        ${total.toFixed(2)}
                    </CustomText>
                </View>
            </View>

            <View style={styles.buttonsContainer}>
                <Pressable style={[styles.button, styles.primaryButton]} onPress={handleBackToHome}>
                    <CustomText size={16} weight="medium" color={Colors.white}>
                        Back to Home
                    </CustomText>
                </Pressable>
                <Pressable style={[styles.button, styles.secondaryButton]} onPress={handleContinueShopping}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        Continue Shopping
                    </CustomText>
                </Pressable>
                <Pressable style={[styles.button, styles.tertiaryButton]} onPress={handleViewOrder}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        View Order Details
                    </CustomText>
                </Pressable>
            </View>
        </ScrollView>
        </>
    );
};

export default CheckoutSuccess;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
        alignItems: 'center',
        gap: 24,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.text50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    summaryCard: {
        width: '100%',
        borderRadius: 4,
        padding: 20,
        alignItems: 'center',
        borderWidth:1,
        borderColor: Colors.text50
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    buttonsContainer: {
        width: '100%',
        gap: 12,
        marginTop: 24,
    },
    button: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 4,
        alignItems: 'center',
    },
    primaryButton: {
        backgroundColor: Colors.text300,
    },
    secondaryButton: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.text50,
    },
    tertiaryButton: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.text50,
    },
});