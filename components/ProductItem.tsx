import Colors from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import { useCart } from "@/context/CartContext";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { CustomText } from "./CustomText";


interface ProductItemProps {
    id: string;
    name: string;
    size: string;
    price: string;
    imageSource: any; // URL string ou require()
    onAddPress?: () => void;
}

const ProductItemComponent: React.FC<ProductItemProps> = ({
    id,
    name,
    size,
    price,
    imageSource,
    onAddPress,
}) => {
    const { dispatch } = useCart();
    return (
        <View style={productStyles.container}>
            {/* Gauche : Image + Infos */}
            <View style={productStyles.leftContainer}>
                {/* Image */}
                <View style={productStyles.imageWrapper}>
                    <Image
                        source={imageSource}
                        style={productStyles.image}
                        resizeMode="contain"
                    />
                </View>

                {/* Nom et taille */}
                <View style={productStyles.infoSection}>
                    <CustomText style={productStyles.productName}>{name}</CustomText>
                    <CustomText style={productStyles.productSize}>{size}</CustomText>
                </View>
            </View>

            {/* Droite : Prix et bouton */}
            <View style={productStyles.rightContainer}>
                <CustomText style={productStyles.productPrice}>{`$${price}`}</CustomText>
                
                <Pressable
                    style={({ pressed }) => [
                        productStyles.addButton,
                        pressed && productStyles.addButtonPressed
                    ]}
                    // onPress={onAddPress}
                    onPress={() => {
                        dispatch({
                            type: 'ADD_ITEM',
                            payload: {
                                id: id,
                                name: name,
                                size: size,          // ✅
                                price: parseFloat(price),
                                imageSource: imageSource, // ✅
                            },
                        });
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={`View ${name} collection`}
                >
                    <AntDesign name="plus" size={16} color={Colors.text300} />
                </Pressable>
            </View>
        </View>
    );
};

export const ProductItem = React.memo(ProductItemComponent);

const productStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: Colors.white,
        borderRadius: 4,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 8, // espacement entre les items
    },

    leftContainer: {
        flex: 1, // ← s’adapte à l’espace restant
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    imageWrapper: {
        width: 64,
        height: 64,
        backgroundColor: '#F6F5F4',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },

    image: {
        width: 48,
        height: 48,
        borderRadius: 4,
    },

    infoSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },

    productName: {
        fontFamily: Fonts.bold,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 19,
        color: Colors.text300,
        flexShrink: 1, // ← permet au texte de se réduire pour éviter le débordement
    },

    productSize: {
        fontFamily: Fonts.regular,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 19,
        color: Colors.text200,
    },

    rightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },

    productPrice: {
        fontFamily: Fonts.bold,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 22,
        color: Colors.text400,
        textAlign: 'center',
        minWidth: 48, // ← garantit que "10.00€" rentre
    },

    addButton: {
        width: 40,
        height: 40,
        backgroundColor: Colors.text50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },

    addButtonPressed: {
        opacity: 0.7,
    },
});

