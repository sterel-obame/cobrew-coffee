import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({ children, style }) => {
    return (
        <View style={[styles.card, style]}>
        {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FEFEFD',
        borderWidth: 1,
        borderColor: '#F6F5F4',
        borderRadius: 4,
        padding: 16,
        shadowColor: '#32475C',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.06,
        shadowRadius: 2,
        elevation: 3,
    },
});

export default Card;