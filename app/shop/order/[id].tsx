// app/shop/order/[id].tsx
import { CustomText } from '@/components/CustomText';
import { HeaderBar } from '@/components/HeaderBar';
import Button from '@/components/order/Button';
import Card from '@/components/order/Card';
import InfoRow from '@/components/order/InfoRow';
import ProductItem from '@/components/order/ProductItem';
import SectionHeader from '@/components/order/SectionHeader';
import Colors from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import { Order } from '@/types/contextTypes';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrderDetailsScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { state: cartState, dispatch: cartDispatch } = useCart();
    const router = useRouter();
    const orderId = useMemo(() => `ord_${Date.now()}`, []);
    

    // Trouver la commande par ID
    const order = cartState.orders.find(o => o.id === id);
    if (!order) {
        return (
            <>
                <Stack.Screen options={{ headerShown: false }} />
                <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View>
                        <CustomText>Order not found</CustomText>
                    </View>
                </SafeAreaView>
            </>
        );
    }

    const handleTrackOrder = () => {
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

    const handleContactSupport = () => {
        router.replace('/(tabs)/home');
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <SafeAreaView style={styles.container}>
                <HeaderBar
                    title="Back"
                    onBackPress={()=>router.back()}
                    showRightIcon={false}
                    rightIconName="trash"
                    borderColor={Colors.text50}
                    iconColor={Colors.error}
                    borderWidth={1}
                />
                <ScrollView 
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* En-tête de la commande */}
                    <Card style={styles.card}>
                        <SectionHeader title={`Order ${order.id}`} />
                        
                        <View style={styles.infoSection}>
                            <InfoRow label="Date" value={order.date} />
                            <InfoRow label="Items" value={order.items.length.toString()} />
                            <InfoRow label="Total" value={`$${order.total.toFixed(2)}`} isLast />
                        </View>
                    </Card>

                    {/* Informations de livraison */}
                    <Card style={styles.card}>
                        <SectionHeader title="Shipping" />
                        
                        <View style={styles.infoSection}>
                            <InfoRow label="Estimated delivery" value="3-5 business days" />
                            <InfoRow label="Carrier" value="Loggi" />
                            <InfoRow label="Order status" value={order.status.charAt(0).toUpperCase() + order.status.slice(1)} isLast />
                        </View>

                        <Button
                            title="Track order"
                            onPress={handleTrackOrder}
                            style={styles.button}
                        />
                    </Card>

                    {/* Articles de la commande */}
                    <Card style={styles.card}>
                        <SectionHeader title="Items" />
                        
                        <View style={styles.productsSection}>
                            {order.items.map((item, index) => (
                                <View key={item.id}>
                                    <ProductItem
                                        imageUrl={item.imageSource}
                                        name={item.name}
                                        variant={item.size}
                                        price={`$${item.price.toFixed(2)}`}
                                        quantity={item.quantity}
                                    />
                                    {index < order.items.length - 1 && (
                                        <View style={styles.separator} />
                                    )}
                                </View>
                            ))}
                        </View>
                    </Card>

                    {/* Bouton support */}
                    <Button
                        title="Contact support"
                        onPress={handleContactSupport}
                        variant="secondary"
                        style={styles.supportButton}
                    />
                </ScrollView>
            </SafeAreaView>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 32,
    },
    card: {
        marginBottom: 16,
    },
    infoSection: {
        gap: 4,
    },
    productsSection: {
        gap: 0,
    },
    separator: {
        height: 1,
        backgroundColor: '#F6F5F4',
        marginVertical: 8,
    },
    button: {
        marginTop: 16,
    },
    supportButton: {
        marginTop: 8,
    },
});
export default OrderDetailsScreen;

// ... styles identiques à ton composant existant