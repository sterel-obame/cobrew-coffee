// app/shop/checkout/review.tsx
import { HeaderBar } from '@/components/HeaderBar';
import Button from '@/components/order/Button';
import Card from '@/components/order/Card';
import InfoRow from '@/components/order/InfoRow';
import ProductItem from '@/components/order/ProductItem';
import SectionHeader from '@/components/order/SectionHeader';
import { ADDRESSES } from '@/constants/addresses';
import Colors from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import { usePayment } from '@/context/PaymentContext';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const MOCK_SELECTED_ADDRESS_ID = 'addr_1';

const ReviewScreen = () => {
    const { state: cartState } = useCart();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { state: paymentState } = usePayment();

    // Récupérer l'adresse
    const selectedAddress = ADDRESSES.find(addr => addr.id === MOCK_SELECTED_ADDRESS_ID);

    // Formater la méthode de paiement
    const getPaymentLabel = () => {
        if (!paymentState.selectedMethod) return 'Not selected';
        
        if (paymentState.selectedMethod.startsWith('card:')) {
            const cardId = paymentState.selectedMethod.split(':')[1];
            const card = paymentState.savedCards.find(c => c.id === cardId);
            return card ? `${card.brand} ****${card.last4}` : 'Credit Card';
        }
        
        switch (paymentState.selectedMethod) {
            case 'paypal': return 'PayPal';
            case 'apple': return 'Apple Pay';
            case 'google': return 'Google Pay';
            case 'cash': return 'Cash on Delivery';
            default: return 'Payment Method';
        }
    };
    // Calculs
    const subtotal = cartState.total;
    const shipping = 4.99;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const handlePlaceOrder = async () => {
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simuler API
        setIsSubmitting(false);
        router.replace('/shop/checkout/checkout-success');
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
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Résumé de la commande */}
                    <Card>
                        <SectionHeader title="Order Summary" />
                        <View style={styles.infoSection}>
                            <InfoRow label="Items" value={`${cartState.count}`} />
                            <InfoRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                            <InfoRow label="Shipping" value={`$${shipping.toFixed(2)}`} />
                            <InfoRow label="Tax" value={`$${tax.toFixed(2)}`} />
                            <InfoRow label="Total" value={`$${total.toFixed(2)}`} isLast />
                        </View>
                    </Card>

                    {/* Adresse de livraison */}
                    <Card>
                        <SectionHeader title="Delivery Address" />
                        <View style={styles.infoSection}>
                            {selectedAddress ? (
                                <>
                                    <InfoRow label="Street" value={selectedAddress.street} />
                                    <InfoRow label="City" value={selectedAddress.city} />
                                    <InfoRow label="State" value={selectedAddress.state} isLast />
                                </>
                            ) : (
                                <InfoRow label="Address" value="Not selected" isLast />
                            )}
                        </View>
                    </Card>

                    {/* Méthode de paiement */}
                    <Card>
                        <SectionHeader title="Payment Method" />
                        <View style={styles.infoSection}>
                            <InfoRow label="Method" value={getPaymentLabel()} isLast />
                        </View>
                    </Card>

                    {/* Produits */}
                    <Card>
                        <SectionHeader title="Items" />
                        <View style={styles.productsSection}>
                            {cartState.items.map((item, index) => (
                                <View key={item.id}>
                                    <ProductItem
                                    imageUrl={undefined} // ou item.imageSource.uri si tu as des URLs
                                    name={item.name}
                                    variant={item.size}
                                    price={`$${item.price.toFixed(2)}`}
                                    quantity={item.quantity}
                                    />
                                    {index < cartState.items.length - 1 && <View style={styles.separator} />}
                                </View>
                            ))}
                        </View>
                    </Card>

                </ScrollView>
                {/* Bouton Place Order */}
                <Button
                    title={isSubmitting ? "Placing Order..." : "Place Order"}
                    onPress={handlePlaceOrder}
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    style={styles.placeOrderButton}
                />
            </SafeAreaView>
        </>
    );
};

export default ReviewScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 32,
        gap:16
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
    placeOrderButton: {
        marginHorizontal: 24,
    },
});