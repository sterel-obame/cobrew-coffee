import { CustomText } from '@/components/CustomText';
import Colors from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

interface CartItemProps {
    id: string;
    name: string;
    size: string;
    price: number; // en nombre
    imageSource: any;
    quantity: number;
}

const CartItemComponent: React.FC<CartItemProps> = ({ id, name, size, price, imageSource, quantity }) => {
    const { dispatch } = useCart();

    const handleIncrease = () => {
        dispatch({ type: 'INCREASE_QUANTITY', payload: { id } });
    };

    const handleDecrease = () => {
        dispatch({ type: 'DECREASE_QUANTITY', payload: { id } });
    };

    return (
        <View style={styles.container}>
            {/* Image */}
            <View style={styles.imageWrapper}>
                <Image source={imageSource} style={styles.image} resizeMode="contain" />
            </View>

            {/* Infos */}
            <View style={styles.infoContainer}>
                <CustomText size={14} weight="medium" color={Colors.text300}>
                    {name}
                </CustomText>
                <CustomText size={14} weight="regular" color={Colors.text200}>
                    {size}
                </CustomText>
                <CustomText size={16} weight="medium" color={Colors.secondaryColor400}>
                    ${price.toFixed(2)}
                </CustomText>
            </View>

            {/* Quantité */}
            <View style={styles.quantityContainer}>
                <Pressable style={styles.quantityButton} onPress={handleDecrease}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        −
                    </CustomText>
                </Pressable>
                <CustomText size={16} weight="medium" color={Colors.text300}>
                    {quantity}
                </CustomText>
                <Pressable style={styles.quantityButton} onPress={handleIncrease}>
                    <CustomText size={16} weight="medium" color={Colors.text300}>
                        +
                    </CustomText>
                </Pressable>
            </View>
        </View>
    );
};

export const CartItem = React.memo(CartItemComponent);
CartItem.displayName = 'CartItem';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingVertical: 8,
        borderRadius:4,
        shadowColor: Colors.text50,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 1,
        elevation: 3,
    },
    imageWrapper: {
        width: 64,
        height: 64,
        backgroundColor: Colors.text50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 48,
        height: 48,
        borderRadius: 4,
    },
    infoContainer: {
        flex: 1,
        marginLeft: 8,
        justifyContent: 'center',
        gap: 4,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.text50,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        gap: 16,
        minWidth: 118,
        justifyContent: 'space-between',
    },
    quantityButton: {
        width: 38,
        height: 40,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
});