import Colors from '@/constants/colors';
import { Fonts } from '@/constants/fonts';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CustomText } from './CustomText';

interface CartProps {
    price: string;
    itemCount: number;
    onGoToCart?: () => void;
}

export const Cart: React.FC<CartProps> = ({ 
    price, 
    itemCount,
    onGoToCart 
}) => {
    return (
        <View style={styles.container}>
            {/* Gauche : Prix et nombre d'articles */}
            <View style={styles.leftSection}>
                <CustomText style={styles.price}>{`$${price}`}</CustomText>
                <CustomText style={styles.itemCount}>/{itemCount} Item{itemCount > 1 ? 's' : ''}</CustomText>
            </View>

            {/* Droite : Bouton Éditer */}
            <Pressable 
                style={({ pressed }) => [
                    styles.editButton,
                    pressed && styles.editButtonPressed
                ]}
                onPress={onGoToCart}
            >
                <CustomText style={styles.editButtonCustomText}>Go to cart</CustomText>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.secondaryColor600,
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 12,
        shadowColor: Colors.text50,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 1,
        elevation: 3,
        // marginVertical: 8,
    },
    
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flexShrink: 1,
    },

    price: {
        fontFamily: Fonts.bold,
        fontWeight: '700',
        fontSize: 18,
        lineHeight: 22,
        color: Colors.white,
        textAlign: 'center',
        minWidth: 60, // permet d’afficher $120.50 sans débordement
    },

    itemCount: {
        fontFamily: Fonts.medium,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 19,
        color: Colors.text50,
        flexShrink: 1,
    },

    editButton: {
        backgroundColor: Colors.white,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        minHeight: 40,
        flexShrink: 0,
    },

    editButtonPressed: {
        opacity: 0.8,
    },

    editButtonCustomText: {
        fontFamily: Fonts.medium,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 22,
        color: Colors.secondaryColor400,
        textAlign: 'center',
    },
});