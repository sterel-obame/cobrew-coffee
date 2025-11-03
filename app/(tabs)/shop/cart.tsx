// app/(tabs)/shop/cart.tsx
import { CartItem } from '@/components/checkout/CartItem'; // Chemin ajusté
import { CustomText } from '@/components/CustomText';
import { HeaderBar } from '@/components/HeaderBar';
import { BottomSheet, BottomSheetRef } from '@/components/ui/BottomSheet';
import Colors from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const CartScreen = () => {
    const { state, dispatch } = useCart();
    const router = useRouter();
    const bottomSheetRef = React.useRef<BottomSheetRef>(null);

    const handleGoToAddress = () => {
        router.push('/shop/checkout/address');
    };

    if (state.items.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <CustomText size={24} weight="medium" color={Colors.text200}>
                    Your cart is empty
                </CustomText>
            </View>
        );
    }

    const deleteAll = () =>{
        try{
            dispatch({type:'CLEAR_CART'})
            bottomSheetRef.current?.dismiss()
        }catch(e){
            console.warn("une erreur s'est produit lors de la suppression: ", e)
        }
    }

    const handleBack = () => {
        router.back(); // ou router.push('/(tabs)/shop')
    };

    const subtotal = state.total;
    const discount = 1.0; // exemple fixe
    const total = subtotal - discount;

    return (
        <>
            <Stack.Screen options={{ headerShown: false }}/>
            <StatusBar style="auto" backgroundColor={Colors.white} />
            <View style={[styles.container,]}>
                <View style={{paddingBottom:4}}>
                    <HeaderBar
                        title="Back"
                        onBackPress={handleBack}
                        showRightIcon={true}
                        rightIconName="trash"
                        onRightPress={()=>bottomSheetRef.current?.present()}
                        borderColor={Colors.text50}
                        iconColor={Colors.error}
                        borderWidth={1}
                    />
                </View>

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Titre */}
                    <View style={{flex:1,flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
                        <CustomText size={18} weight="medium" color={Colors.text300}>
                            Items
                        </CustomText>
                    </View>

                    {/* Liste des items */}
                    <View style={styles.itemsContainer}>
                        {state.items.map((item) => (
                            <CartItem
                                key={item.id}
                                id={item.id}
                                name={item.name}
                                size={item.size}
                                price={item.price}
                                imageSource={item.imageSource}
                                quantity={item.quantity}
                            />
                        ))}
                    </View>

                    {/* Séparateur */}
                    <View style={styles.separator} />

                        {/* Résumé */}
                        <View style={styles.summaryContainer}>
                            <CustomText size={14} weight="medium" color={Colors.text300} style={styles.summaryTitle}>
                                Resume
                            </CustomText>

                            <View style={styles.summaryRow}>
                                <CustomText size={16} weight="regular" color={Colors.text200}>
                                    Subtotal
                                </CustomText>
                                <CustomText size={16} weight="regular" color={Colors.text200}>
                                    ${subtotal.toFixed(2)}
                                </CustomText>
                            </View>

                            <View style={styles.summaryRow}>
                                <CustomText size={16} weight="regular" color={Colors.text200}>
                                    Discount
                                </CustomText>
                                <CustomText size={16} weight="regular" color={Colors.text200}>
                                    -${discount.toFixed(2)}
                                </CustomText>
                            </View>

                            <View style={styles.summaryRow}>
                                <CustomText size={16} weight="bold" color={Colors.text300}>
                                    Total
                                </CustomText>
                                <CustomText size={16} weight="medium" color={Colors.text300}>
                                    ${total.toFixed(2)}
                                </CustomText>
                            </View>
                        </View>
                </ScrollView>

                {/* Footer fixe (comme dans Figma) */}
                <View style={styles.footer}>
                    <View style={styles.footerLeft}>
                        <CustomText size={16} weight="bold" color={Colors.black}>
                            ${total.toFixed(2)}
                        </CustomText>
                        <CustomText size={14} weight="medium" color={Colors.text200}>
                            /{state.count} Item{state.count > 1 ? 's' : ''}
                        </CustomText>
                    </View>
                    <Pressable style={styles.continueButton} onPress={handleGoToAddress}>
                        <CustomText size={16} weight="medium" color={Colors.white}>
                            Continue
                        </CustomText>
                    </Pressable>
                </View>

                {/* BottomSheet pour le formulaire */}
                <BottomSheet ref={bottomSheetRef} snapPoints={['40%']} withBackdrop>
                    <View style={{flex:1, marginHorizontal:24}}>
                        <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:4, marginBottom:24}}>
                            <CustomText size={24} weight='medium' color={Colors.secondaryColor400}>
                                warning
                            </CustomText>
                            <Ionicons name='warning' size={24} color={Colors.secondaryColor400} />
                        </View>
                        <View style={{flex:1, marginBottom:24}}>
                            <Text style={{textAlign:'center', fontFamily:Fonts.medium, fontSize:14}}>
                                Warning: You are about to delete all the products from your cart.
                                This action is irreversible.
                            </Text>
                        </View>
                        <View style={{flex:1, gap:16, marginBottom:24}}>
                            <Pressable style={[styles.button, styles.secondaryButton]} onPress={()=>bottomSheetRef.current?.dismiss()}>
                                <CustomText size={16} weight="bold" color={Colors.text300}>
                                    Cancel
                                </CustomText>
                            </Pressable>
                            <Pressable style={[styles.button, styles.secondaryButton]} onPress={deleteAll}>
                                <CustomText size={16} weight="bold" color={Colors.secondaryColor400}>
                                    delete all 
                                </CustomText>
                            </Pressable>
                        </View>
                    </View>
                </BottomSheet>
            </View>
        </>
    );
};

export default CartScreen;

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingTop: 100,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        // On garde les bordures arrondies du BottomSheet, même en écran plein (design Figma)
        paddingTop: 16,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 100, // espace pour le footer fixe
    },
    itemsContainer: {
        width: '100%',
        gap: 16,
    },
    separator: {
        height: 0.5,
        backgroundColor: Colors.text50,
        opacity: 0.5,
        marginVertical: 16,
    },
    summaryContainer: {
        width: '100%',
        gap: 12,
    },
    summaryTitle: {
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F6F5F4',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: Colors.text50,
    },
    footerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    continueButton: {
        backgroundColor: Colors.text300,
        borderRadius: 4,
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
        button: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 4,
        alignItems: 'center',
    },
        secondaryButton: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.text50,
    },
});