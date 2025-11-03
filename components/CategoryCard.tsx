import Colors from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { CustomText } from "./CustomText";

interface CategoryCardProps {
    title: string;
    imageSource: any; // require() ou URI
    onPress?: () => void;
    width?: number; // facultatif : pour ajuster selon FlatList
}

const CategoryCardComponent: React.FC<CategoryCardProps> = ({
    title,
    imageSource,
    onPress,
    width = 164,
}) => {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.container,
                { width },
                pressed && styles.pressed,
            ]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`View ${title} collection`}
        >
            {/* Image */}
            <View style={styles.imageWrapper}>
                <Image
                    source={imageSource}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>

            {/* Titre + flèche */}
            <View style={styles.textSection}>
                <CustomText
                    size={16}
                    weight="medium"
                    color={Colors.text400 || Colors.text300}
                    align="left"
                    numberOfLines={1}
                >
                    {title}
                </CustomText>

                <View style={styles.iconRow}>
                    <Ionicons name="arrow-forward" size={10} color="#624D34" />
                </View>
            </View>
        </Pressable>
    );
};

export const CategoryCard = React.memo(CategoryCardComponent);

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FAFAFA",
        borderWidth: 1,
        borderColor: "rgba(184, 92, 56, 0.05)",
        borderRadius: 4,
        padding: 4,
        gap: 8,
    },
    pressed: {
        opacity: 0.8,
    },
    imageWrapper: {
        width: "100%",
        aspectRatio: 156 / 160, // adapte la hauteur proportionnellement
        borderRadius: 4,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    textSection: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    iconRow: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 8,
    },
});
