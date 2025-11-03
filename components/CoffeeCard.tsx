import Colors from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import { Dimensions, Image, Pressable, StyleSheet, View } from "react-native";
import { CustomText } from "./CustomText";


interface CoffeeCardProps {
    name: string;
    size: string;
    imageSource: any; // URL string ou require()
    onPress?: () => void;
}

export const CoffeeCard: React.FC<CoffeeCardProps> = ({
    name,
    size,
    imageSource,
    onPress,
}) => {
    const { width } = Dimensions.get('window');
    const CARD_MARGIN = 0;
    const CARD_WIDTH = (width - 24 * 2 - CARD_MARGIN * 2 * 3) / 3; // paddingHorizontal + marges
    return (
        <Pressable
            style={({ pressed }) => [
                coffeeStyles.container,
                pressed && coffeeStyles.containerPressed, { width: CARD_WIDTH }
            ]}
            onPress={onPress}
        >
            {/* Image */}
            <View style={coffeeStyles.imageWrapper}>
                <Image
                    source={imageSource}
                    style={coffeeStyles.image}
                    resizeMode="contain"
                />
            </View>

            {/* Infos : Nom et taille */}
            <View style={coffeeStyles.infoSection}>
                <CustomText align="center" style={coffeeStyles.coffeeName}>{name}</CustomText>
                <CustomText align="center" style={coffeeStyles.coffeeSize}>{size}</CustomText>
            </View>
        </Pressable>
    );
};

const coffeeStyles = StyleSheet.create({
    container: {
        // width: 117,
        height: 134,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
        borderWidth: 1,
        borderColor: 'rgba(184, 92, 56, 0.05)',
        paddingVertical: 8,
        paddingHorizontal: 8,
        gap: 8,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'rgba(50, 71, 92, 0.06)',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 1,
        elevation: 2,
    },

    containerPressed: {
        opacity: 0.8,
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
        width: 52,
        height: 52,
    },

    infoSection: {
        width: '100%',
        alignItems: 'center', // ← centrer le texte horizontalement
        justifyContent: 'center',
        paddingHorizontal: 4, // un léger padding pour éviter le collage sur les bords
    },

    coffeeName: {
        fontFamily: Fonts.bold,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 19,
        textAlign: 'center',
        color: Colors.text300,
        flexShrink: 1, // ← permet au texte de se réduire pour éviter le débordement
    },

    coffeeSize: {
        fontFamily: Fonts.regular,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 19,
        textAlign: 'center',
        color: Colors.text200,
        flexShrink: 1, // ← permet au texte de se réduire pour éviter le débordement
    },
});