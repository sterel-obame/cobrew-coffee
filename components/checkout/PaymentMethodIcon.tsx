// /components/checkout/PaymentMethodIcon.tsx
import Colors from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface PaymentMethodIconProps {
    type: 'card' | 'paypal' | 'apple' | 'google' | 'cash';
    size?: number;
}

export const PaymentMethodIcon: React.FC<PaymentMethodIconProps> = ({ type, size = 24 }) => {
    const getIcon = () => {
        switch (type) {
            case 'card': return 'card';
            case 'paypal': return 'logo-paypal';
            case 'apple': return 'logo-apple';
            case 'google': return 'logo-google';
            case 'cash': return 'cash';
            default: return 'card';
        }
    };

    const getColor = () => {
        switch (type) {
            case 'paypal': return '#003087';
            case 'apple': return '#000000';
            case 'google': return '#4285F4';
            case 'cash': return Colors.text300;
            default: return Colors.text300;
        }
    };

    return (
        <View style={[styles.iconContainer, { backgroundColor: `${getColor()}10` }]}>
            <Ionicons name={getIcon()} size={size} color={getColor()} />
        </View>
    );
};

const styles = StyleSheet.create({
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
});