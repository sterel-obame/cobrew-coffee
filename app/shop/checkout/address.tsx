// app/shop/checkout/address.tsx
import { AddAddressForm } from '@/components/checkout/AddAddressForm';
import { CustomText } from '@/components/CustomText';
import { HeaderBar } from '@/components/HeaderBar';
import { BottomSheet, BottomSheetRef } from '@/components/ui/BottomSheet';
import Colors from '@/constants/colors';
import { useAddress } from '@/context/AddressContext';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

const AddressScreen = () => {
    const router = useRouter();
    const { state, dispatch } = useAddress();
    const bottomSheetRef = React.useRef<BottomSheetRef>(null);

    const handleSelectAddress = (id: string) => {
        dispatch({ type: 'SELECT_ADDRESS', payload: id });
    };

    const handleAddAddress = (newAddress: any) => {
        dispatch({ type: 'ADD_ADDRESS', payload: newAddress });
    };

    const handleDeleteAddress = (id: string) => {
        dispatch({ type: 'DELETE_ADDRESS', payload: id });
    };

    const handleContinue = async () => {
        if (!state.selectedAddressId) return;
        // Simuler API
        await new Promise(resolve => setTimeout(resolve, 2000));
        router.push('/shop/checkout/payment');
    };

    const selectedAddress = state.addresses.find(a => a.id === state.selectedAddressId);
    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <View style={[styles.container,]}>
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
                        Deliver to Address
                    </CustomText>

                    {state.addresses.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <CustomText size={20} weight="medium" color={Colors.text200}>
                                No addresses saved. 
                            </CustomText>
                            <CustomText size={20} weight="medium" color={Colors.text200}>
                                Please add a new address.
                            </CustomText>
                        </View>
                    ) : (
                        <View style={styles.addressesList}>
                            {state.addresses.map((addr) => (
                                <View key={addr.id} style={styles.addressRow}>
                                    <Pressable
                                        style={[
                                            styles.addressItem,
                                            addr.id === state.selectedAddressId && styles.addressItemSelected,
                                        ]}
                                        onPress={() => handleSelectAddress(addr.id)}
                                    >
                                        <CustomText size={14} weight="medium" color={Colors.text300}>
                                            {addr.street}
                                        </CustomText>
                                        <CustomText size={14} weight="regular" color={Colors.text200}>
                                            {`${addr.city}, ${addr.state} ${addr.zipCode || ''}`}
                                        </CustomText>
                                    </Pressable>
                                    {state.addresses.length > 0 && (
                                        <Pressable
                                            onPress={() => handleDeleteAddress(addr.id)}
                                            style={styles.deleteButton}
                                        >
                                            <Ionicons name='trash-outline' size={20} color={Colors.error} />
                                        </Pressable>
                                    )}
                                </View>
                            ))}
                        </View>
                    )}
                    <Pressable
                        style={styles.addAddressButton}
                        onPress={() => bottomSheetRef.current?.present()}
                    >
                        <CustomText size={16} weight="medium" color={Colors.secondaryColor400}>
                            + Add new address
                        </CustomText>
                    </Pressable>
                </ScrollView>

                <Pressable
                    style={[
                        styles.continueButton,
                        (!selectedAddress) && styles.continueButtonDisabled,
                    ]}
                    onPress={handleContinue}
                    disabled={!selectedAddress}
                >
                    <CustomText size={16} weight="medium" color={Colors.white}>
                        Continue to Payment
                    </CustomText>
                </Pressable>

                <BottomSheet ref={bottomSheetRef} snapPoints={['60%']} withBackdrop>
                    <AddAddressForm
                    onClose={() => bottomSheetRef.current?.dismiss()}
                    onSave={handleAddAddress}
                    />
                </BottomSheet>
            </View>
        </>
    );
};

export default AddressScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        // paddingTop: 20,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    title: {
        marginBottom: 24,
    },
    emptyContainer:{
        flex:1,
        marginVertical:32,
        justifyContent:'center',
        alignItems:'center'
    },
    addressesList: {
        gap: 12,
        marginBottom: 24,
    },
    addressRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addressItem: {
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.text50,
        borderRadius: 4,
        flex: 1,
        marginRight: 8,
    },
    addressItemSelected: {
        borderColor: Colors.text300,
        backgroundColor: '#f0f9f4',
    },
    deleteButton: {
        padding: 8,
        position:'absolute',
        top:0,
        right:10,
        zIndex:10
    },
    addAddressButton: {
        paddingVertical: 12,
        alignItems: 'center',
    },
    continueButton: {
        position: 'absolute',
        bottom: 24,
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