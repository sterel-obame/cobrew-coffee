import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

interface ProductItemProps {
    imageUrl?: string;
    name: string;
    variant: string;
    price: string;
    quantity: number;
}

const ProductItem: React.FC<ProductItemProps> = ({
    imageUrl,
    name,
    variant,
    price,
    quantity,
}) => {
    console.log(imageUrl)
    return (
        <View style={styles.container}>
            {/* Image et informations produit */}
            <View style={styles.productInfo}>
                <View style={styles.imageContainer}>
                {imageUrl ? (
                    <Image source={{ uri: imageUrl }} style={styles.image} />
                ) : (
                    <View style={styles.placeholderImage}>
                        <Text style={styles.placeholderText}>📦</Text>
                    </View>
                )}
                </View>
                
                <View style={styles.details}>
                    <Text style={styles.productName} numberOfLines={2}>
                        {name}
                    </Text>
                    <Text style={styles.variant}>{variant}</Text>
                </View>
            </View>

            {/* Prix et quantité */}
            <View style={styles.priceSection}>
                <Text style={styles.price}>{price}</Text>
                <Text style={styles.quantity}>Quantity: {quantity}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 12,
    },
    productInfo: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1,
        marginRight: 16,
    },
    imageContainer: {
        marginRight: 8,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 4,
    },
    placeholderImage: {
        width: 40,
        height: 40,
        borderRadius: 4,
        backgroundColor: '#F6F5F4',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 16,
    },
    details: {
        flex: 1,
    },
    productName: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 19,
        color: '#32221A',
        marginBottom: 4,
    },
    variant: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 19,
        color: '#5F5752',
    },
    priceSection: {
        alignItems: 'flex-end',
    },
    price: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 19,
        color: '#32221A',
        marginBottom: 4,
    },
    quantity: {
        fontFamily: 'Open Sans',
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 19,
        color: '#5F5752',
    },
});

export default ProductItem;