import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CreditCardPreviewProps {
    cardNumber: string;
    cardHolder: string;
    expiryDate: string;
}

const CreditCardPreview: React.FC<CreditCardPreviewProps> = ({
    cardNumber,
    cardHolder,
    expiryDate,
}) => {
    const formatCardNumber = (number: string) => {
        const cleaned = number.replace(/\s/g, '');
        if (cleaned.length === 0) return 'XXXX XXXX XXXX XXXX';
        
        const visiblePart = cleaned.slice(-4);
        const hiddenParts = 'XXXX XXXX XXXX '.slice(0, 15 - visiblePart.length);
        return hiddenParts + visiblePart;
    };

    return (
        <View style={styles.container}>
            {/* Fond avec dégradé */}
            <View style={styles.background}>
                <View style={styles.gradient} />
            </View>
            
            {/* Cercles colorés */}
            <View style={styles.circlesContainer}>
                <View style={[styles.circle, styles.redCircle]} />
                <View style={[styles.circle, styles.yellowCircle]} />
            </View>

            {/* Numéro de carte */}
            <View style={styles.cardNumberContainer}>
                <Text style={styles.cardNumberText}>
                {formatCardNumber(cardNumber)}
                </Text>
            </View>

            {/* Informations détenteur et expiration */}
            <View style={styles.infoContainer}>
                <View style={styles.infoSection}>
                    <Text style={styles.infoLabel}>Card holder</Text>
                    <Text style={styles.infoValue}>
                        {cardHolder || 'Stérel obame'}
                    </Text>
                </View>
                <View style={[styles.infoSection, { alignItems: 'flex-end' }]}>
                    <Text style={styles.infoLabel}>Expires</Text>
                    <Text style={styles.infoValue}>
                        {expiryDate || '09 / 32'}
                    </Text>
                </View>
            </View>

            {/* Logos décoratifs */}
            <View style={styles.logoTop} />
            <View style={styles.logoBottom} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 200,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 32,
    },
    background: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#DFAC97',
        borderRadius: 12,
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#8F472B', // Fallback color
    },
    circlesContainer: {
        position: 'absolute',
        top: 16,
        left: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    circle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        marginRight: 12,
    },
    redCircle: {
        backgroundColor: '#F14336',
        opacity: 0.8,
    },
    yellowCircle: {
        backgroundColor: '#FFC107',
    },
    cardNumberContainer: {
        position: 'absolute',
        top: 70,
        left: 20,
        right: 20,
    },
    cardNumberText: {
        fontFamily: 'Poppins',
        fontSize: 18,
        fontWeight: '500',
        letterSpacing: 2,
        color: '#FFFFFF',
    },
    infoContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoSection: {
        flex: 1,
    },
    infoLabel: {
        fontFamily: 'Open Sans',
        fontSize: 10,
        fontWeight: '400',
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: '#FFFFFF',
        opacity: 0.8,
        marginBottom: 4,
    },
    infoValue: {
        fontFamily: 'Open Sans',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: '#FFFFFF',
    },
    logoTop: {
        position: 'absolute',
        right: -30,
        top: -20,
        width: 120,
        height: 120,
        backgroundColor: '#EFD5CB',
        opacity: 0.2,
        borderRadius: 60,
        transform: [{ rotate: '45deg' }],
    },
    logoBottom: {
        position: 'absolute',
        right: -60,
        bottom: -80,
        width: 120,
        height: 120,
        backgroundColor: '#EFD5CB',
        opacity: 0.2,
        borderRadius: 60,
        transform: [{ rotate: '45deg' }],
    },
});

export default CreditCardPreview;