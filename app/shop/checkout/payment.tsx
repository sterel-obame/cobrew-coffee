// app/shop/checkout/payment.tsx
import { CardForm } from '@/components/checkout/CardForm';
import { PaymentMethodIcon } from '@/components/checkout/PaymentMethodIcon';
import { CustomText } from '@/components/CustomText';
import { HeaderBar } from '@/components/HeaderBar';
import { BottomSheet, BottomSheetRef } from '@/components/ui/BottomSheet';
import Colors from '@/constants/colors';
import { usePayment } from '@/context/PaymentContext';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';

const PaymentScreen = () => {
    const router = useRouter();
    const { state, dispatch } = usePayment();
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSelectMethod = (methodId: string) => {
        dispatch({ type: 'SELECT_METHOD', payload: methodId });
    };

    const handleAddCard = () => {
        bottomSheetRef.current?.present();
    };

    const handleContinue = async () => {
        if (!state.selectedMethod) return;
        setIsSubmitting(true); // ← active le chargement
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false); // ← désactive après
        router.push('/shop/checkout/review');
    };

    const isContinueEnabled = !!state.selectedMethod;

    return (
        <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.container}>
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
                <CustomText size={18} weight="medium" color={Colors.text300} style={styles.title}>
                    Payment Method
                </CustomText>

                {/* Cartes enregistrées */}
                {state.savedCards.map((card) => (
                    <View key={card.id} style={styles.cardRow}>
                        <Pressable
                            style={[
                                styles.methodItem,
                                state.selectedMethod === `card:${card.id}` && styles.methodItemSelected,
                            ]}
                            onPress={() => handleSelectMethod(`card:${card.id}`)}
                        >
                            <PaymentMethodIcon type="card" />
                            <View style={styles.cardInfo}>
                                <CustomText size={16} weight="medium" color={Colors.text300}>
                                    {card.brand.charAt(0).toUpperCase() + card.brand.slice(1)} ****{card.last4}
                                </CustomText>
                                <CustomText size={14} weight="regular" color={Colors.text200}>
                                    Expires {card.expMonth}/{card.expYear}
                                </CustomText>
                            </View>
                        </Pressable>
                        <Pressable
                            onPress={() => dispatch({ type: 'DELETE_CARD', payload: card.id })}
                            style={styles.deleteButton}
                        >
                            <Ionicons name='trash-outline' size={20} color={Colors.error} />
                        </Pressable>
                    </View>
                ))}

                {/* Autres méthodes */}
                <CustomText size={16} weight="medium" color={Colors.text300} style={styles.sectionTitle}>
                    Other Methods
                </CustomText>
                {(['paypal', 'apple', 'google', 'cash'] as const).map((method) => (
                    <Pressable
                    key={method}
                    style={[
                        styles.methodItem,
                        state.selectedMethod === method && styles.methodItemSelected,
                    ]}
                    onPress={() => handleSelectMethod(method)}
                    >
                    <PaymentMethodIcon type={method} />
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        {method === 'paypal' ? 'PayPal' :
                        method === 'apple' ? 'Apple Pay' :
                        method === 'google' ? 'Google Pay' : 'Cash on Delivery'}
                    </CustomText>
                    </Pressable>
                ))}

                {/* Ajouter une nouvelle carte */}
                <Pressable style={styles.addCardButton} onPress={handleAddCard}>
                    <CustomText size={16} weight="medium" color={Colors.secondaryColor400}>
                    + Add new card
                    </CustomText>
                </Pressable>
            </ScrollView>

            <Pressable
                style={[
                    styles.continueButton,
                    (!isContinueEnabled || isSubmitting) && styles.continueButtonDisabled,
                ]}
                onPress={handleContinue}
                disabled={!isContinueEnabled || isSubmitting}
            >
                {isSubmitting ? (
                    <ActivityIndicator size="small" color={Colors.white} />
                ) : (
                    <CustomText size={16} weight="medium" color={Colors.white}>
                        Continue to Review
                    </CustomText>
                )}
            </Pressable>

            <BottomSheet ref={bottomSheetRef} snapPoints={['70%']} withBackdrop>
            <CardForm
                onValidChange={() => {}} // on ne valide pas ici, car on sauvegarde via le contexte
                onSubmit={() => bottomSheetRef.current?.dismiss()}
                onClose={() => bottomSheetRef.current?.dismiss()}
            />
            </BottomSheet>
        </View>
        </>
    );
};

export default PaymentScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingTop: 20,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
        gap:16,
    },
    title: {
        marginBottom: 16,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
        deleteButton: {
        padding: 8,
        position:'absolute',
        right:0,
        top:0,
        zIndex:10
    },
    sectionTitle: {
        marginBottom: 12,
        marginTop: 24,
    },
    methodItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.text50,
        borderRadius: 4,
        gap: 16,
    },
    methodItemSelected: {
        borderColor: Colors.text300,
        backgroundColor: '#f0f9f4',
    },
    cardInfo: {
        flex: 1,
        gap: 4,
    },
    addCardButton: {
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 12,
    },
    continueButton: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        backgroundColor: Colors.text300,
        borderRadius: 4,
        paddingVertical: 16,
        alignItems: 'center',
    },
    continueButtonDisabled: {
        opacity: 0.5,
    },
});